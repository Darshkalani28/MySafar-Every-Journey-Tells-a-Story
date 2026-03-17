import { format } from "path";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Safar - Stories written by you",
      version: "1.0.0",
      description:
        "This is the API documentation for My Safar, a platform where users can share their stories and experiences. The API allows you to create, read, update, and delete stories, as well as manage user accounts and interactions.",
    },
    servers: [
      {
        url: "http://localhost:8000",
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        registerUser: {
          type: "object",
          required: ["fullname", "email", "password", "contact"],
          properties: {
            fullname: {
              type: "string",
              description: "Full name of the user",
              example: "Darsh Kalani",
            },
            email: {
              type: "string",
              description: "Email address of the user",
              example: "darshkalani@example.com",
            },
            password: {
              type: "string",
              description: "Password for the user account",
              example: "password123",
            },
            avatar: {
              type: "string",
              description: "URL of the user avatar",
              format: "binary",
              example: "https://example.com/avatar.jpg",
            },
            contact: {
              type: "number",
              description: "Contact number of the user",
              example: 1234567890,
            },
          },
        },

        loginUser: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              description: "Email address of the user",
              example: "admin@test.com",
            },
            password: {
              type: "string",
              description: "Password for the user account",
              example: "admin",
            },
          },
        },
        destination: {
          type: "object",
          required: ["title", "location", "startDate", "endDate"],
          properties: {
            title: {
              type: "string",
              description: "Title of the destination",
              example: "My Trip to Paris",
            },
            coverImage: {
              type: "string",
              description: "URL of the cover image for the destination",
              format: "binary",
              example: "https://example.com/paris.jpg",
            },
            summary: {
              type: "string",
              description: "Summary of the destination experience",
              example: "I had an amazing time exploring the city of lights!",
            },
            location: {
              type: "string",
              description: "Main location or state of the destination",
              example: "Paris, France",
            },
            startDate: {
              type: "string",
              format: "date",
              description: "Start date of the trip",
              example: "2023-06-01",
            },
            endDate: {
              type: "string",
              format: "date",
              description: "End date of the trip",
              example: "2023-06-10",
            },
          },
        },
        story: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665fabc123456789abcd1234",
            },
            destinationId: {
              type: "string",
            },
            title: {
              type: "string",
              example: "My Goa Adventure",
            },
            description: {
              type: "string",
              example: "Amazing trip to Goa beaches",
            },
            location: {
              type: "string",
              example: "Goa",
            },
            coverImage: {
              type: "string",
              example: "https://cloudinary.com/goa.jpg",
            },
            photos: {
              type: "array",
              items: {
                type: "string",
                example: "https://cloudinary.com/photo1.jpg",
              },
            },
            days: {
              type: "number",
              example: 5,
            },
            likes: {
              type: "number",
              example: 120,
            },
          },
        },
        wishlist: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665fa12bcd123456abcd9876",
            },
            name: {
              type: "string",
              example: "Visit Bali",
            },
            note: {
              type: "string",
              example: "Must visit Bali beach resort",
            },
            createdAt: {
              type: "string",
              example: "2024-06-01T10:20:30.000Z",
            },
            updatedAt: {
              type: "string",
              example: "2024-06-02T12:10:20.000Z",
            },
          },
        },
        bucketlist: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665fa12bcd123456abcd9876",
            },
            itemName: {
              type: "string",
              example: "Camera",
            },
            qty: {
              type: "number",
              example: 1,
            },
            createdAt: {
              type: "string",
              example: "2024-06-01T10:20:30.000Z",
            },
            updatedAt: {
              type: "string",
              example: "2024-06-02T12:10:20.000Z",
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js", "./src/swagger_doc/*.js"],
};

export default options;
