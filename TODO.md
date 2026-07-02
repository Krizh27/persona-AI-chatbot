# Persona Engine - Project Roadmap

This document tracks the engineering milestones and phases for building the production-quality AI Persona system.

## Phase 1: Data Collection & Normalization (Completed)
The foundational pipeline for retrieving, cleaning, and structuring raw data.
- [x] Create modular `Downloader` architecture.
- [x] Implement robust error handling (fail-safes for missing transcripts).
- [x] Extract raw `youtube-transcript` data.
- [x] Develop multi-dimensional `Classifier` (heuristics for video type, energy, skill, etc.).
- [x] Implement `ManifestManager` to track dataset statistics and aggregated topics.
- [x] Implement `Normalizer` interface to clean raw transcripts.

## Phase 2: Knowledge Graph Architecture (Completed)
Restructuring the data storage into a graph-based semantic structure for RAG.
- [x] Design `VideoProfile` structure (concepts, analogies, skill requirements).
- [x] Design `TopicProfile` structure for cross-video knowledge aggregation.
- [x] Design `LearningResource` structure for recommendations.
- [x] Refactor `Storage` to use `knowledge/<persona>/` (videos, topics, people, resources).
- [x] Scaffold pure interfaces for `KnowledgeExtractor`, `RecommendationExtractor`, and `Chunker`.

## Phase 3: Semantic Chunking & Vectorization (Next)
Preparing the normalized transcripts for embedding and retrieval.
- [ ] Implement advanced semantic chunking in `Chunker.ts` (token-based or time-based).
- [ ] Implement `EmbeddingGenerator` to connect to OpenAI/Cohere embeddings API.
- [ ] Store vectors in a vector database (e.g., Pinecone, Chroma, or FAISS).

## Phase 4: LLM Knowledge Extraction (Upcoming)
Replacing heuristic interfaces with actual LLM calls to populate the Knowledge Graph.
- [ ] Connect `KnowledgeExtractor` to an LLM (e.g., GPT-4o or Claude 3.5 Sonnet).
- [ ] Implement prompt templates for extracting concepts and analogies authentically.
- [ ] Connect `RecommendationExtractor` to identify and format playlists/courses.
- [ ] Backfill all previously downloaded videos to populate the knowledge graph.

## Phase 5: The Retrieval Engine (Upcoming)
Building the semantic retrieval logic for querying the Persona graph.
- [ ] Implement `Retriever` module.
- [ ] Build logic for finding prerequisite topics (`recommendedAfter`, `recommendedBefore`).
- [ ] Implement hybrid search (keyword + vector).
- [ ] Create the `PromptBuilder` to format retrieved context dynamically.

## Phase 6: Persona Chat API & Frontend (Upcoming)
The user-facing layer and final application.
- [ ] Develop the conversational agent logic (managing chat history).
- [ ] Enforce behavioral cloning (tone, vocabulary, humor) via system prompts.
- [ ] Build simple API backend (Express/FastAPI).
- [ ] Build sleek, modern chat UI.
- [ ] End-to-End Evaluation.
