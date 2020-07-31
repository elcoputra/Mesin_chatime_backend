import express, { Application, Request, Response, NextFunction } from 'express';
import { graphqlHTTP } from 'express-graphql';
import bodyParser from 'body-parser';

import mongoose, { connect } from 'mongoose';

import graphqlSchema from './graphql/schema';
import graphqlResolver from './graphql/resolvers';

import isAuth from './middleware/isAuth'

var cors = require('cors');

const app: Application = express();
app.use(cors());
app.use(bodyParser.json());
app.use(isAuth)

app.get('/', (req: Request, res: Response, next: NextFunction) => {
  res.send('WHAT !');
});

app.use(
  '/graphql',
  graphqlHTTP({
    graphiql: true,
    schema: graphqlSchema,
    rootValue: graphqlResolver,
  })
);

connect(`mongodb+srv://chatime:1234567890@cluster0.3aj9v.mongodb.net/chatime?retryWrites=true&w=majority`, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    app.listen(process.env.PORT || 5000, () => console.log('Server Running'));
  })
  .catch((err) => {
    console.log(err);
  });
