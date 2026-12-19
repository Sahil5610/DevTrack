import Issue from "./models/Issue.js";

// Test 1: Required fields
try {
    const emptyIssue = new Issue();

    await emptyIssue.validate();

    console.log("Required field test: FAILED");
} catch (error) {
    console.log("Required field error:", error.message);
}

// Test 2: Invalid priority
try {
    const invalidIssue = new Issue({
        title: "Login error",
        description: "User cannot log in",
        project: "DevTrack",
        priority: "Urgent"
    });

    await invalidIssue.validate();

    console.log("Priority test: FAILED");
} catch (error) {
    console.log("Priority error:", error.message);
}

// Test 3: Valid issue and default values
try {
    const validIssue = new Issue({
        title: "Login error",
        description: "User cannot log in",
        project: "DevTrack"
    });

    await validIssue.validate();

    console.log("Validation: PASSED");
    console.log("Status:", validIssue.status);
    console.log("Priority:", validIssue.priority);
    console.log("Assigned to:", validIssue.assignedTo);

} catch (error) {
    console.log("Validation error:", error.message);
}