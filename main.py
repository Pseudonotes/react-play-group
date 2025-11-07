# import Fastapi as FastApi
from fastapi import FastAPI, WebSocket

app = FastAPI(summary="Websocket for my web app")


@app.websocket("/ws")
async def websocket(client:WebSocket):
	await client.accept() # accept new client
	while True:
		m = await client.receive_text() # receive
		await client.send(
			{
				"type": "websocket.send",
				"text": f'client : {m}'
			}
		) # pub
