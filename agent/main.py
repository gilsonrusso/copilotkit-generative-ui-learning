import os
# Disable CopilotKit telemetry
os.environ["COPILOTKIT_TELEMETRY_DISABLED"] = "true"

from fastapi import FastAPI
from dotenv import load_dotenv
from copilotkit import CopilotKitMiddleware

# Load environment variables from .env file
load_dotenv()

# CopilotKit and AG-UI dependencies for the AG-UI server
from ag_ui_langgraph import add_langgraph_fastapi_endpoint
from copilotkit import LangGraphAGUIAgent
from langchain.agents import create_agent
from langgraph.checkpoint.memory import MemorySaver

# LLM provider configuration
from llm import get_llm

# Simple helper that starts the server and manages port conflicts
from helper import start_server
from fastapi.middleware.cors import CORSMiddleware

# Build the AG-UI endpoint into a FastAPI app
app = FastAPI()

# Allow CORS requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Retrieve LLM instance dynamically. 
# Defaults to Gemini/Google, or OpenAI if LLM_PROVIDER=openai.
# You can also pass "openai" or "gemini" directly to override: get_llm("openai")
llm = get_llm()

graph = create_agent(
    model=llm,
    checkpointer=MemorySaver(),
    tools=[],
    middleware=[CopilotKitMiddleware()],
    system_prompt=" You are a data analysis agent. "
)


agent = LangGraphAGUIAgent(
    name="lesson2_agent",
    description="Lesson 2 chart agent",
    graph=graph
)

add_langgraph_fastapi_endpoint(app=app, agent=agent, path="/")

if __name__ == "__main__":
    # Start the server
    start_server(app, port=8002)

