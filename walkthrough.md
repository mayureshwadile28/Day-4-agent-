# Active Recall Coach Walkthrough

I have successfully modified the AI agent to become an Active Recall Coach for Day 4.

## Changes Made

1.  **Content File**: Created `backend/shared-data/day4_tutor_content.json` with concepts (Variables, Loops, Functions).
2.  **Environment**: Created `backend/.env.local` with the provided API keys.
3.  **Agent Logic**: Completely rewrote `backend/src/agent.py` to implement the `TutorAgent`.
    *   **Modes**: Implemented `learn`, `quiz`, and `teach_back` modes.
    *   **Voices**: Configured Murf voices for each mode:
        *   Learn: **Matthew**
        *   Quiz: **Alicia**
        *   Teach-back: **Ken**
    *   **Flow**: The agent greets the user, asks for a mode, and switches voices/instructions accordingly.

## How to Run

1.  Navigate to the `backend` directory:
    ```powershell
    cd backend
    ```

2.  Run the agent:
    ```powershell
    python src/agent.py dev
    ```
    (Or if you use `uv` or `task`: `task dev`)

3.  Connect to the agent using the LiveKit Sandbox or your frontend.

## Features

*   **Mode Switching**: Say "Switch to Learn mode", "Switch to Quiz mode", etc.
*   **Concept Navigation**: Say "Next concept" to move to the next topic.
*   **Interactive Learning**:
    *   In **Learn** mode, listen to explanations.
    *   In **Quiz** mode, answer questions and get feedback.
    *   In **Teach-back** mode, explain concepts yourself and get evaluated.

## Advanced Features (Challenge)

I have also implemented the **Advanced Challenge** features:

1.  **Mastery Tracking**: The agent tracks your progress for each concept in `backend/shared-data/mastery.json`. It saves:
    *   Times taught/quizzed/explained.
    *   Last score and running average score.
2.  **Teach-back Evaluation**: In Teach-back mode, the agent evaluates your explanation (currently using a keyword/length heuristic for speed) and provides a score (0-100) and feedback.
3.  **Dynamic Instructions**: The agent mentions your current mastery level when starting Teach-back mode.
