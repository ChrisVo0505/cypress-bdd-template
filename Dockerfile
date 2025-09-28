FROM cypress/included:latest
RUN mkdir /cypress-docker && mkdir -p /home/.aws
WORKDIR /home/.aws
WORKDIR /cypress-docker
COPY ./package.json .
COPY ./cypress.config.ts .
COPY ./jsconfig.json .
RUN apt-get update && \
    apt-get install -y chromium && \
    npm cache clean --force && \
    npm config set strict-ssl false && \
    npm install --force && \
    npm install node -g --force && \
    CYPRESS_DOWNLOAD_MIRROR=https://cy-cdn.currents.dev npx cypress install --force
ENTRYPOINT ["npm", "run"]