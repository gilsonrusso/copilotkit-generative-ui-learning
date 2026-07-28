import uvicorn
import socket

def is_port_in_use(port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        return s.connect_ex(('localhost', port)) == 0

def start_server(app, port: int = 8000):
    current_port = port
    while is_port_in_use(current_port):
        print(f"Port {current_port} is in use, trying next port...")
        current_port += 1
    
    print(f"Starting server on port {current_port}...")
    # Using the app object directly works, but to support hot reload we can pass the string if it's imported.
    # Since we are passing the app object directly, reload must be False.
    uvicorn.run(app, host="127.0.0.1", port=current_port)
