
FROM python:3.12-slim
RUN apt-get update && apt-get install -y nodejs npm

WORKDIR /app
COPY . .

RUN pip install --no-cache-dir -r requirements.txt

RUN npm install

EXPOSE 5000 3000

CMD ["sh", "-c", "python main.py & node server.js"]
