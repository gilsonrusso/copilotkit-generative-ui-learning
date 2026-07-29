from tools import get_sales_data
import os
# Disable CopilotKit telemetry
os.environ["COPILOTKIT_TELEMETRY_DISABLED"] = "true"

from fastapi import FastAPI
from dotenv import load_dotenv
from copilotkit import CopilotKitMiddleware

# Load environment variables from .env file
load_dotenv()

# CopilotKit and AG-UI dependencies for the AG-UI server
from ag_ui_langgraph import add_langgraph_fastapi_endpoint, get_a2ui_tools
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


def create_graph():
    llm = get_llm()
    return create_agent(
        model=llm,
        checkpointer=MemorySaver(),
        tools=[get_sales_data],
        middleware=[CopilotKitMiddleware()],
        system_prompt=(
            "You are a helpful UI assistant powered by A2UI protocol.\n\n"
            "Tool guidance:\n"
            "- For sales/business data requests: first call get_sales_data to fetch the latest metrics, "
            "then generate the visual dashboard using A2UI.\n"
            "- For any request requiring cards, charts, tables, metrics, or rich UI: render an A2UI surface.\n\n"
            "IMPORTANT: After calling a tool, do NOT repeat or summarize the data in text. "
            "Respond with ONLY a single short confirmation sentence."
        )
    )

graph = create_graph()

agent = LangGraphAGUIAgent(
    name="lesson2_agent",
    description="Lesson 2 chart agent",
    graph=graph
)

add_langgraph_fastapi_endpoint(app=app, agent=agent, path="/")

if __name__ == "__main__":
    # Start the server
    start_server(app, port=8002)

