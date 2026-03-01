require("dotenv").config();
const express = require("express");
const app = express();
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const port = process.env.PORT || 3000;
const db = require("./models");
const { sequelize } = db;

const userRouter = require("./src/routes/userRoutes");
const paymentRouter = require("./src/routes/paymentRoutes");
const billsPaymentRouter = require("./src/routes/billsPaymentRoutes");  

app.use(express.json());

// const options = {
//   definition: {
//     openapi: "3.0.0",
//     info: {
//       title: "Hello World",
//       version: "1.0.0",
//       description: "API for bills payment documentations",
//     },
//     contact: [
//       {
//         name: "Backend team",
//         email: "kehinde.Asogba.it@gmail.com",
//       },
//     ],
//   },
//   servers: [{ url: `http://locahost:${port}` }],
//   apis: [".src/routes/**/*.js"], // files containing annotations as above
// };

// const swaggerSpec = swaggerJsdoc(options);
// app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Hello World",
      version: "1.0.0",
      description: "API for bills payment documentations",
      contact: {
        name: "Backend team",
        email: "kehinde.Asogba.it@gmail.com",
      },
    },
    components: {
  securitySchemes: {
    bearerAuth: {
      type: "http",
      scheme: "bearer",
      bearerFormat: "JWT",
    },
  },
},

    servers: [
      {
        url: `http://localhost:${port}`,
      },
    ],
  },
  apis: ["./src/routes/**/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


sequelize
  .authenticate()
  .then((result) => {
    console.log("database established");
    app.listen(port, () => {
      console.log("Database connected succesfully");
      console.log(`Server is listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.log("Databaase error : ", err);
  });

app.use("/user", userRouter);
app.use("/pay", paymentRouter); 
app.use("/bills", billsPaymentRouter);
