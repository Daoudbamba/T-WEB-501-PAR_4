FROM python:3.10-alpine

WORKDIR /app

# Copier uniquement requirements.txt d'abord (meilleur cache)
COPY requirements.txt /app/

RUN pip install --no-cache-dir -r requirements.txt

# Copier le code source (en excluant les fichiers via .dockerignore)
COPY . /app/

EXPOSE 40020

# Ne pas exécuter en tant que root
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
RUN chown -R appuser:appgroup /app
USER appuser

CMD ["python", "app.py"]