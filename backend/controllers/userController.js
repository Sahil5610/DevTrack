import { getAuth } from "firebase-admin/auth";

export const getUsers = async (req, res) => {

    try {

        const users = [];
        let pageToken;

        do {

            const result = await getAuth().listUsers(
                1000,
                pageToken
            );

            for (const user of result.users) {

                if (user.disabled) continue;

                users.push({
                    uid: user.uid,
                    name:
                        user.displayName?.trim() ||
                        `Developer (${user.uid.slice(-6)})`
                });

            }

            pageToken = result.pageToken;

        } while (pageToken);

        users.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

        return res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });

    } catch (error) {

        console.error("Unable to retrieve users:", error.code);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve registered users"
        });

    }
};