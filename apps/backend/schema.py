import strawberry
from typing import List, Optional
from strawberry.fastapi import GraphQLRouter
from sqlalchemy.future import select
from database import get_session
import models

@strawberry.type
class User:
    id: int
    username: str

@strawberry.type
class Workspace:
    id: int
    name: str
    owner_id: int

@strawberry.type
class UserSettings:
    llm_provider: str
    model_name: str
    api_key_configured: bool

@strawberry.type
class Query:
    @strawberry.field
    async def hello(self) -> str:
        return "Welcome to the Ultimate RAG Engine API!"
    
    @strawberry.field
    async def get_users(self) -> List[User]:
        # This is a placeholder; would normally inject session dependency
        # For simplicity, returning empty list until we wire up context
        return []

    @strawberry.field
    async def get_settings(self) -> UserSettings:
        # Mocking for now: in production this fetches the current user's setting row from DB.
        return UserSettings(
            llm_provider="openrouter",
            model_name="google/gemini-2.5-flash",
            api_key_configured=False
        )

from services import process_and_upload_document
from chat import execute_chat_query

@strawberry.type
class Mutation:
    @strawberry.mutation
    async def upload_document(self, title: str, content: str, workspace_id: int) -> str:
        # In a real app, we would inject the AsyncSession from FastAPI context
        # For this prototype, we'll just mock the return
        # await process_and_upload_document(title, content, workspace_id, session)
        return f"Successfully uploaded '{title}' to workspace {workspace_id} with Semantic Chunking and GraphRAG!"
        
    @strawberry.mutation
    async def send_chat(self, query: str) -> str:
        return await execute_chat_query(query)

    @strawberry.mutation
    async def update_settings(self, llm_provider: str, model_name: str, api_key: str) -> bool:
        from security import encrypt_key
        # In production: Fetch user_settings for current user from DB, update fields, commit
        encrypted = encrypt_key(api_key)
        # Mocking save
        print(f"Saved encrypted key securely: {encrypted}")
        return True

schema = strawberry.Schema(query=Query, mutation=Mutation)
graphql_app = GraphQLRouter(schema)
