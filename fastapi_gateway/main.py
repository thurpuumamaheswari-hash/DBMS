from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SPRING_BOOT_URL = "http://localhost:8082"

# ----------------------------------
# HOME
# ----------------------------------

@app.get("/")
def home():
    return {
        "message": "Content Publishing API Gateway Running"
    }

# ----------------------------------
# AUTH APIs
# ----------------------------------

@app.post("/auth/register")
def register(user: dict = Body(...)):

    response = requests.post(
        f"{SPRING_BOOT_URL}/auth/register",
        json=user
    )

    try:
        return response.json()
    except:
        return {
            "status": response.status_code,
            "message": response.text
        }


@app.post("/auth/login")
def login(user: dict = Body(...)):

    response = requests.post(
        f"{SPRING_BOOT_URL}/auth/login",
        json=user
    )

    try:
        return response.json()
    except:
        return {
            "status": response.status_code,
            "message": response.text
        }

# ----------------------------------
# CONTENT APIs
# ----------------------------------

@app.get("/content")
def get_all_content():

    response = requests.get(
        f"{SPRING_BOOT_URL}/content"
    )

    return response.json()


@app.get("/content/{content_id}")
def get_content(content_id: int):

    response = requests.get(
        f"{SPRING_BOOT_URL}/content/{content_id}"
    )

    return response.json()


@app.post("/content")
def create_content(content: dict = Body(...)):

    response = requests.post(
        f"{SPRING_BOOT_URL}/content",
        json=content
    )

    return response.json()


@app.put("/content/{content_id}")
def update_content(
        content_id: int,
        content: dict = Body(...)
):

    response = requests.put(
        f"{SPRING_BOOT_URL}/content/{content_id}",
        json=content
    )

    return response.json()


@app.delete("/content/{content_id}")
def delete_content(content_id: int):

    response = requests.delete(
        f"{SPRING_BOOT_URL}/content/{content_id}"
    )

    return {
        "message": "Content Deleted Successfully"
    }


@app.post("/content/{content_id}/publish")
def publish_content(content_id: int):

    response = requests.post(
        f"{SPRING_BOOT_URL}/content/{content_id}/publish"
    )

    return response.json()

# ----------------------------------
# DRAFT APIs
# ----------------------------------

@app.get("/drafts")
def get_all_drafts():

    response = requests.get(
        f"{SPRING_BOOT_URL}/drafts"
    )

    return response.json()


@app.get("/drafts/{draft_id}")
def get_draft(draft_id: int):

    response = requests.get(
        f"{SPRING_BOOT_URL}/drafts/{draft_id}"
    )

    return response.json()


@app.post("/drafts")
def create_draft(draft: dict = Body(...)):

    response = requests.post(
        f"{SPRING_BOOT_URL}/drafts",
        json=draft
    )

    return response.json()


@app.put("/drafts/{draft_id}")
def update_draft(
        draft_id: int,
        draft: dict = Body(...)
):

    response = requests.put(
        f"{SPRING_BOOT_URL}/drafts/{draft_id}",
        json=draft
    )

    return response.json()


@app.delete("/drafts/{draft_id}")
def delete_draft(draft_id: int):

    response = requests.delete(
        f"{SPRING_BOOT_URL}/drafts/{draft_id}"
    )

    return {
        "message": "Draft Deleted Successfully"
    }
@app.get("/users")
def get_users():

    response = requests.get(
        f"{SPRING_BOOT_URL}/users"
    )

    return response.json()


@app.delete("/users/{id}")
def delete_user(id: int):

    response = requests.delete(
        f"{SPRING_BOOT_URL}/users/{id}"
    )

    return response.text
@app.put("/content/{id}")
def update_content(
        id: int,
        content: dict = Body(...)
):

    response = requests.put(
        f"{SPRING_BOOT_URL}/content/{id}",
        json=content
    )

    return response.json()


@app.post("/content/{id}/publish")
def publish_content(id: int):

    response = requests.post(
        f"{SPRING_BOOT_URL}/content/{id}/publish"
    )

    return response.json()
@app.put("/drafts/{id}")
def update_draft(
        id: int,
        draft: dict = Body(...)
):

    response = requests.put(
        f"{SPRING_BOOT_URL}/drafts/{id}",
        json=draft
    )

    return response.json()
@app.get("/analytics")
def get_analytics():

    users = requests.get(
        f"{SPRING_BOOT_URL}/users"
    ).json()

    content = requests.get(
        f"{SPRING_BOOT_URL}/content"
    ).json()

    drafts = requests.get(
        f"{SPRING_BOOT_URL}/drafts"
    ).json()

    return {
        "totalUsers": len(users),
        "totalContent": len(content),
        "totalDrafts": len(drafts)
    }