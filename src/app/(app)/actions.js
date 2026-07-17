"use server";
import axios from "axios";

const DEV = process.env.NODE_ENV === "development";

const leetcodeQuery = `query getUserStats($username: String!) {
  matchedUser(username: $username) {
    username

    profile {
      ranking
      userAvatar
      realName
      reputation
      starRating
    }

    submitStats {
      acSubmissionNum {
        difficulty
        count
      }
      totalSubmissionNum {
        difficulty
        submissions
      }
    }

    contributions {
      points
    }

    submissionCalendar
  }

  allQuestionsCount {
    difficulty
    count
  }
}`;

const getProcessedLeetCodeData = ({ leetcodeData }) => {
    console.log("[getLeetcodeMetrics][getProcessedLeetCodeData] [original data] ", leetcodeData);
    // console.log("[getLeetcodeMetrics][getProcessedLeetCodeData] [original data] ", JSON.parse(leetcodeData));
    const user = leetcodeData.matchedUser;

    const acStats = user.submitStats.acSubmissionNum;
    const totalStats = user.submitStats.totalSubmissionNum;
    const questions = leetcodeData.allQuestionsCount;

    const getCount = (arr, difficulty) =>
        arr.find(item => item.difficulty === difficulty)?.count ?? 0;

    const getSubmissions = (arr, difficulty) =>
        arr.find(item => item.difficulty === difficulty)?.submissions ?? 0;

    const accepted = getCount(acStats, "All");
    console.log("acStats ones", acStats)
    const totalSubmissions = getSubmissions(totalStats, "All");

    const processedLeetcodeData = {

        totalSolved: accepted,

        ranking: user.profile?.ranking ?? 0,

        contributionPoints: user.contributions?.points ?? 0,

        totalQuestions: getCount(questions, "All"),

        easySolved: getCount(acStats, "Easy"),
        totalEasy: getCount(questions, "Easy"),

        mediumSolved: getCount(acStats, "Medium"),
        totalMedium: getCount(questions, "Medium"),

        hardSolved: getCount(acStats, "Hard"),
        totalHard: getCount(questions, "Hard"),

        submissionCalendar: user.submissionCalendar
            ? JSON.parse(user.submissionCalendar)
            : {}
    };
    console.log("[getLeetcodeMetrics][getProcessedLeetCodeData] [processed data] ", processedLeetcodeData);

    return processedLeetcodeData;
}

export async function getLeetMetrics({ username }) {



    try {
        if (!username || username.trim() === "") {
            throw new Error("Invalid payload.")
        }

        const leetcodeRes = await axios.post(
            "https://leetcode.com/graphql",
            {
                query: leetcodeQuery,
                variables: { username },
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "Referer": "https://leetcode.com",
                    "Origin": "https://leetcode.com",
                    "User-Agent": "Mozilla/5.0"
                },
                timeout: 10000,
            }
        );
        if (leetcodeRes.status !== 200) throw new Error("Data not found.");

        const leetMetrics = getProcessedLeetCodeData({ leetcodeData: leetcodeRes.data.data });

        if (DEV) {
            console.error("[getLeetMetrics][data sent]", leetMetrics);
        }

        return {
            type: "success",
            message: "Data found Successfully.",
            data: leetMetrics
        };

    } catch (error) {
        if (DEV) {
            console.error("[getLeetMetrics]", error);
        }

        return {
            type: "error",
            message: error?.message ?? "Failed to fetch the leetcode metrics.",
        };
    }

}
