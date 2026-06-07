from fastapi import FastAPI
from database import engine, Base
from schema import graphql_app
import models
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Setup tables on startup
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    # Teardown logic
    await engine.dispose()

app = FastAPI(title="Ultimate RAG Engine", lifespan=lifespan)

# Add GraphQL route
app.include_router(graphql_app, prefix="/graphql")

@app.get("/")
async def root():
    return {"message": "Welcome to the Ultimate RAG Engine API! Head to /graphql for the GraphQL playground."}
