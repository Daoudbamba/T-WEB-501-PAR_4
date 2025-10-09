FROM python:3.10-slim

RUN apt-get update && \
    apt-get upgrade -y && \
    apt-get install -y gcc pkg-config default-libmysqlclient-dev

WORKDIR /app

COPY requirements.txt /app

RUN pip install -r requirements.txt

COPY . /app

EXPOSE 40020

CMD ["flask", "run", "--host=0.0.0.0"]