# -------------------------
# Base image
# -------------------------
FROM node:20-alpine

# Set working directory
WORKDIR /usr/src/app

# Expose Nest dev port
EXPOSE 3000

