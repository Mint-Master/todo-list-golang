FROM golang:1.21-alpine

WORKDIR /app

# Install git (needed for go mod download)
RUN apk add --no-cache git

# Copy all source code first
COPY . .

# Download dependencies and create go.sum
RUN go mod tidy
RUN go mod download

# Expose port
EXPOSE 8080

# Run the application
CMD ["go", "run", "main.go"]
