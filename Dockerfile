FROM python:3.12-slim
WORKDIR /app
COPY backend /app/backend
COPY frontend /app/frontend
EXPOSE 8765
CMD ["python","backend/server.py","--listen","0.0.0.0"]
