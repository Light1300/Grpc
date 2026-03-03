# 🚀 gRPC User Service — Node.js + TypeScript

![Node.js](https://img.shields.io/badge/Node.js-22.x-green)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue)
![gRPC](https://img.shields.io/badge/gRPC-Enabled-orange)
![Architecture](https://img.shields.io/badge/Architecture-Layered-black)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

A minimal, production-structured **gRPC microservice** built with Node.js and TypeScript, demonstrating clean separation between transport and business logic layers.

This project is intentionally structured to mirror real-world backend service design.

---

## 📌 Project Intent

This project was built to:

* Understand gRPC internals in Node.js
* Work directly with Protocol Buffers contracts
* Implement proper service-layer separation
* Replace REST-style thinking with internal RPC-based architecture
* Create a scalable foundation for microservices

It serves as a clean template for internal service-to-service communication.

---

# 🏗 Architecture Overview

We intentionally separated concerns into **Transport Layer** and **Service Layer**.

---

## 🔷 High-Level System Diagram

```mermaid
flowchart TD
    Client[Client<br/>Postman / gRPC Client]
    Transport[gRPC Transport Layer<br/>server.ts]
    Service[Service Layer<br/>user.service.ts]
    Data[Future: Database Layer]

    Client --> Transport
    Transport --> Service
    Service --> Data
    Service --> Transport
    Transport --> Client
```

---

## 🔷 Layered Architecture Diagram

```mermaid
flowchart LR
    subgraph Transport Layer
        A[gRPC Server]
        B[Proto Loader]
        C[Status Code Mapping]
    end

    subgraph Service Layer
        D[User Service]
        E[Business Logic]
    end

    A --> D
    D --> E
```

---

# 🧱 Layer Responsibilities

## 1️⃣ Transport Layer (gRPC)

**Location:**

```
src/grpc/server.ts
```

Responsibilities:

* Accept gRPC requests
* Deserialize Protobuf payloads
* Call service methods
* Map errors to gRPC status codes
* Return response via callback

It handles:

* Networking
* Protocol concerns
* Error translation

It does **not** contain business logic.

---

## 2️⃣ Service Layer (Business Logic)

**Location:**

```
src/modules/user/user.service.ts
```

Responsibilities:

* Domain logic
* Data handling
* Business rules

It knows nothing about:

* gRPC
* HTTP
* Networking

This makes it:

* Testable
* Reusable
* Independent of transport

---

# 🔄 Request Lifecycle

For every unary RPC:

```mermaid
sequenceDiagram
    participant Client
    participant gRPC
    participant Service

    Client->>gRPC: GetUser(id)
    gRPC->>Service: getUserById(id)
    Service-->>gRPC: user | null
    gRPC-->>Client: Response or Error
```

Rules enforced:

* `callback` is called exactly once
* Return either `(error)` or `(null, response)`
* Explicit status mapping for errors

---

# 📄 Protobuf Contract

**Location:**

```
src/grpc/proto/user.proto
```

```proto
syntax = "proto3";

package user;

service UserService {
  rpc GetUser (GetUserRequest) returns (GetUserResponse);
}

message GetUserRequest {
  string id = 1;
}

message GetUserResponse {
  string id = 1;
  string name = 2;
  string email = 3;
}
```

The `.proto` file is the strict contract between client and server.

---

# 🚀 Why gRPC Instead of REST?

### ✅ Strongly Typed Contracts

Protocol Buffers enforce schema validation.

### ✅ High Performance

* HTTP/2
* Binary serialization
* Smaller payload size

### ✅ Microservice Ready

Ideal for:

* Internal service communication
* High-throughput backends
* Event-driven systems

### ✅ Explicit Error Handling

Using `grpc.status` codes:

* NOT_FOUND
* INTERNAL
* etc.

---

# 📂 Project Structure

```
src/
 ├── grpc/
 │    ├── proto/
 │    │     user.proto
 │    ├── server.ts
 ├── modules/
 │    └── user/
 │         └── user.service.ts
 ├── index.ts
```

### Design Principle

Transport layer ≠ Business logic

Each file has a single responsibility.

---

# 🛠 Getting Started

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Build

```bash
npm run build
```

### 3️⃣ Start Server

```bash
node dist/index.js
```

Server runs on:

```
localhost:50051
```

---

# 🧪 Testing

You can test using:

* Postman (gRPC mode)
* grpcurl CLI
* client.ts

Example request:

```json
{
  "id": "1"
}
```

---

# 🧠 Key Learning Outcomes

This project demonstrates:

* gRPC server implementation in Node
* Proper proto file resolution in production builds
* Unary RPC lifecycle handling
* Status code mapping
* Layer separation architecture
* Clean project structure for microservices

---

# 🔮 Future Enhancements

* Replace dynamic proto loading with static code generation
* Add streaming RPC example
* Add server reflection
* Enable TLS
* Introduce structured logging
* Dockerize service
* Add database integration

---

# 📌 Summary

This project serves as a foundational microservice template built with:

* TypeScript (strict mode)
* Node.js
* gRPC
* Clean layered architecture

It reflects production backend design principles and prepares the ground for scalable internal services.



