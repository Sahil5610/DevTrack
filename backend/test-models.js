import test from "node:test";
import assert from "node:assert/strict";
import Issue from "./models/Issue.js";
import { resolveAssignee } from "./utils/resolveAssignee.js";
import { createIssue, updateIssue, getIssues } from "./controllers/issueController.js";
import { deleteComment } from "./controllers/commentController.js";

const fields = { title: "Login", description: "Cannot sign in", project: "DevTrack" };
function response() {
    return {
        status(code) { this.code = code; return this; },
        json(body) { this.body = body; }
    };
}

test("required fields, enum validation and defaults", async () => {
    await assert.rejects(new Issue().validate(), error => {
        assert.deepEqual(Object.keys(error.errors).sort(), ["description", "project", "title"]);
        return true;
    });
    for (const priority of ["Urgent", null]) {
        await assert.rejects(new Issue({ ...fields, priority }).validate(), /priority/);
    }
    const issue = new Issue(fields);
    await issue.validate();
    assert.equal(issue.priority, "Medium");
    assert.equal(issue.status, "Open");
    assert.equal(issue.assignedTo, "Unassigned");
    assert.equal(issue.assignedToUid, null);
});

test("assignment lookup, invalid and disabled users", async () => {
    const lookup = async uid => ({ uid, displayName: " Sam ", disabled: uid === "disabled" });
    assert.deepEqual(await resolveAssignee("abc", lookup), { assignedToUid: "abc", assignedTo: "Sam" });
    for (const uid of ["disabled", " ", {}, "x".repeat(129)]) {
        await assert.rejects(resolveAssignee(uid, lookup), { name: "AssignmentError" });
    }
});

test("create and clear assignment, validate updates and reject bad IDs", async t => {
    const res = response();
    t.mock.method(Issue, "create", async data => data);
    await createIssue({ body: fields }, res);
    assert.equal(res.code, 201);
    assert.equal(res.body.data.assignedToUid, null);
    const update = t.mock.method(Issue, "findByIdAndUpdate", async () => null);
    const params = { id: String(new Issue()._id) };
    await updateIssue({ params, body: { assignedToUid: "", assignedTo: "fake" } }, res);
    assert.equal(res.code, 404);
    const [, change, options] = update.mock.calls[0].arguments;
    assert.deepEqual(change.$set, { assignedToUid: null, assignedTo: "Unassigned" });
    assert.equal(options.runValidators, true);
    await updateIssue({ params: { id: "bad" }, body: fields }, res);
    assert.equal(res.code, 400);
    assert.equal(update.mock.callCount(), 1);
});

test("literal search and invalid project filter", async t => {
    const res = response();
    const find = t.mock.method(Issue, "find", () => ({ sort: async () => [] }));
    await getIssues({ query: { search: "a.b" } }, res);
    assert.equal(res.code, 200);
    assert.equal(find.mock.calls[0].arguments[0].$or[0].title.$regex, "a\\.b");
    await getIssues({ query: { project: {} } }, res);
    assert.equal(res.code, 400);
});

test("only the comment author can delete", async t => {
    const issue = new Issue({ ...fields, comments: [{ authorUid: "author", authorName: "Sam", message: "Hi" }] });
    const params = { id: String(issue._id), commentId: String(issue.comments[0]._id) };
    t.mock.method(Issue, "findById", () => ({ select: async () => issue }));
    const write = t.mock.method(Issue, "updateOne", async () => ({ modifiedCount: 1 }));
    const res = response();
    await deleteComment({ params, user: { uid: "other" } }, res);
    assert.equal(res.code, 403);
    assert.equal(write.mock.callCount(), 0);
    await deleteComment({ params, user: { uid: "author" } }, res);
    assert.equal(res.code, 200);
    assert.deepEqual(write.mock.calls[0].arguments[1].$pull.comments, { _id: params.commentId, authorUid: "author" });
});
