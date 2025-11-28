// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MultiQuestionPoll {
    // -------- POLL QUESTIONS (FIXED) --------
    string public q1 = "Which programming language do you prefer?";
    string public q2 = "Which frontend framework do you use the most?";
    string public q3 = "Which mobile app technology do you like?";
    string public q4 = "Which cloud platform do you trust the most?";

    // -------- OPTIONS FOR EACH QUESTION --------
    string[4] public q1Options = ["Python", "JavaScript", "Java", "C++"];
    string[4] public q2Options = ["React", "Angular", "Vue", "Svelte"];
    string[4] public q3Options = ["Flutter", "React Native", "Swift", "Kotlin"];
    string[4] public q4Options = [
        "AWS",
        "Azure",
        "Google Cloud",
        "DigitalOcean"
    ];

    // -------- VOTES FOR EACH QUESTION --------
    uint[4] public q1Votes;
    uint[4] public q2Votes;
    uint[4] public q3Votes;
    uint[4] public q4Votes;

    // Track if a user has voted for each question
    mapping(address => bool) public votedQ1;
    mapping(address => bool) public votedQ2;
    mapping(address => bool) public votedQ3;
    mapping(address => bool) public votedQ4;

    // -------- VOTING FUNCTIONS --------
    function voteQ1(uint option) public {
        require(option < 4, "Invalid option!");
        require(!votedQ1[msg.sender], "Already voted Q1!");
        votedQ1[msg.sender] = true;
        q1Votes[option]++;
    }

    function voteQ2(uint option) public {
        require(option < 4, "Invalid option!");
        require(!votedQ2[msg.sender], "Already voted Q2!");
        votedQ2[msg.sender] = true;
        q2Votes[option]++;
    }

    function voteQ3(uint option) public {
        require(option < 4, "Invalid option!");
        require(!votedQ3[msg.sender], "Already voted Q3!");
        votedQ3[msg.sender] = true;
        q3Votes[option]++;
    }

    function voteQ4(uint option) public {
        require(option < 4, "Invalid option!");
        require(!votedQ4[msg.sender], "Already voted Q4!");
        votedQ4[msg.sender] = true;
        q4Votes[option]++;
    }

    // -------- GET FULL QUESTION + OPTIONS + VOTES --------
    function getQ1()
        public
        view
        returns (string memory, string[4] memory, uint[4] memory)
    {
        return (q1, q1Options, q1Votes);
    }

    function getQ2()
        public
        view
        returns (string memory, string[4] memory, uint[4] memory)
    {
        return (q2, q2Options, q2Votes);
    }

    function getQ3()
        public
        view
        returns (string memory, string[4] memory, uint[4] memory)
    {
        return (q3, q3Options, q3Votes);
    }

    function getQ4()
        public
        view
        returns (string memory, string[4] memory, uint[4] memory)
    {
        return (q4, q4Options, q4Votes);
    }
}
