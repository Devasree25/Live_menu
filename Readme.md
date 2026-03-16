# 🍔 Food Delivery API – DevOps Deployment using Docker & Kubernetes

## 📌 Project Overview

This project demonstrates how to deploy a **Node.js Food Delivery API** using **modern DevOps practices**.
The goal of the project is to ensure **zero-downtime deployment** by containerizing the application using Docker and managing it using Kubernetes.

In traditional systems, updating an application may require stopping the server, which leads to downtime.
This project solves that problem by using **containerization and orchestration**, allowing updates without interrupting the service.

---

# 🎯 Project Objective

The main objective of this project is to:

* Build a simple **Food Delivery API** using Node.js
* Containerize the application using Docker
* Deploy the containerized application using Kubernetes
* Run multiple replicas of the application
* Ensure **high availability and zero downtime during updates**

---

# 🧰 Tools and Technologies Used

## 1. Node.js

Node.js is used to create the backend API for the food delivery service.
The API provides a menu endpoint that returns food items in JSON format.

## 2. Docker

Docker is used to **containerize the application**.
It packages the application along with all dependencies into a portable container.

Benefits:

* Runs consistently across environments
* Simplifies deployment
* Easy to scale

## 3. Kubernetes

Kubernetes is used to **manage and orchestrate containers**.

It helps in:

* Running multiple instances of the application
* Automatic container restart if a container fails
* Load balancing traffic
* Rolling updates without downtime

## 4. kubectl

kubectl is the **command line tool used to interact with Kubernetes clusters**.

It allows us to:

* Deploy applications
* Monitor pods
* Manage services

## 5. Docker Desktop

Docker Desktop is used to run **Docker containers and a local Kubernetes cluster** for development and testing.

## 6. YAML

YAML files are used to define Kubernetes resources such as:

* Deployments
* Services

These files act as configuration instructions for Kubernetes.

---

# 📁 Project Structure

```
Live_menu/
│
├── server.js
├── package.json
├── Dockerfile
├── deployment.yaml
├── service.yaml
└── README.md
```

### server.js

Contains the Node.js API that serves the food menu.

### Dockerfile

Defines how the Docker image for the application is built.

### deployment.yaml

Defines the Kubernetes deployment configuration including:

* Number of replicas
* Container image
* Container port

### service.yaml

Creates a Kubernetes service that exposes the application to users.

---

# ⚙️ How the System Works

The workflow of the system is:

Developer → Docker → Kubernetes → User

Detailed flow:

1. The developer creates a Node.js API.
2. Docker builds an image of the application.
3. Kubernetes deploys multiple containers from the image.
4. A Kubernetes service exposes the application.
5. Users access the API through the service.

---

# 🐳 Docker Containerization

Docker packages the application and its dependencies into a **container**.

Steps:

1. Define instructions in a **Dockerfile**
2. Build the Docker image
3. Run the container

Command used:

```
docker build -t food-delivery-app .
```

---

# ☸️ Kubernetes Deployment

Kubernetes is used to deploy multiple copies (replicas) of the application.

Example configuration:

```
replicas: 3
```

This means three instances of the application will run simultaneously.

Benefits:

* Load balancing
* High availability
* Fault tolerance

Deployment command:

```
kubectl apply -f deployment.yaml
```

---

# 🌐 Kubernetes Service

The Kubernetes service exposes the application externally.

Example configuration:

```
nodePort: 30007
```

Users can access the API using:

```
http://localhost:30007/menu
```

---

# 🔄 Rolling Updates (Zero Downtime)

One of the main advantages of Kubernetes is **rolling updates**.

Instead of stopping the application during updates, Kubernetes replaces containers one by one.

Process:

1. Update application code
2. Rebuild Docker image
3. Restart Kubernetes deployment

Command used:

```
kubectl rollout restart deployment food-delivery-deployment
```

This ensures the application **remains available during updates**.

---

# 📊 System Architecture

```
User
  ↓
Kubernetes Service
  ↓
Pod 1
Pod 2
Pod 3
  ↓
Docker Containers
  ↓
Node.js Food API
```

---

# 🚀 Features of the System

* Containerized application deployment
* Multiple application replicas
* Load balanced traffic
* Automatic container recovery
* Rolling updates without downtime
* Scalable architecture

---

# ▶️ How to Run the Project

### Step 1 – Build Docker Image

```
docker build -t food-delivery-app .
```

### Step 2 – Deploy Application

```
kubectl apply -f deployment.yaml
```

### Step 3 – Create Service

```
kubectl apply -f service.yaml
```

### Step 4 – Access API

Open browser:

```
http://localhost:30007/menu
```

---

# 🏁 Conclusion

This project demonstrates how modern DevOps tools such as Docker and Kubernetes can be used to deploy applications efficiently.

By using containerization and orchestration, the system ensures:

* High availability
* Fault tolerance
* Zero downtime deployment

These practices are widely used in real-world production environments.

---
