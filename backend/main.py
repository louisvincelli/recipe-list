import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

#pydantic models defined
class Fruit(BaseModel):
    name: str

class Fruits(BaseModel):
    fruits: List[Fruit]

app = FastAPI()

#Define base url or base origin of endpoints to be able to call on server, deployed link too goes here
origins = [
    "http://localhost:3000",
    "http://localhost:5173"
]

#give access of frontend to interact w backend AND block out any other requests from unknown sources.
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#in memory database that wont persist when app shuts down. Using python dictionary
memory_db = {"fruits": []}
#mock app frontend may call fruits

#GET endpoint that will return all fruits stored in db
@app.get("/fruits", response_model=Fruits)
def get_fruits():
    #go to slash fruits endpoint and response model must be fruits.
    return Fruits(fruits=memory_db["fruits"])

#not getting so no return
@app.post("/fruits", response_model=Fruit)
def add_fruit(fruit: Fruit):
    memory_db["fruits"].append(fruit)
    return fruit

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
    #run on all active IP Addresses. port 8000 is default for FastAPI
#ENTIRE API DONE ^^^^^^^^^^^^^^ send curl requests or POSTMAN to test without frontend
#go to localhost:8000/fruits

