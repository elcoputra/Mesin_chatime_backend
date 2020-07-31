"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const express_graphql_1 = require("express-graphql");
const body_parser_1 = __importDefault(require("body-parser"));
const mongoose_1 = require("mongoose");
const schema_1 = __importDefault(require("./graphql/schema"));
const resolvers_1 = __importDefault(require("./graphql/resolvers"));
const isAuth_1 = __importDefault(require("./middleware/isAuth"));
var cors = require('cors');
const app = express_1.default();
app.use(cors());
app.use(body_parser_1.default.json());
app.use(isAuth_1.default);
app.get('/', (req, res, next) => {
    res.send('WHAT !');
});
app.use('/graphql', express_graphql_1.graphqlHTTP({
    graphiql: true,
    schema: schema_1.default,
    rootValue: resolvers_1.default,
}));
mongoose_1.connect(`mongodb+srv://chatime:1234567890@cluster0.3aj9v.mongodb.net/chatime?retryWrites=true&w=majority`, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => {
    app.listen(process.env.PORT || 5000, () => console.log('Server Running'));
})
    .catch((err) => {
    console.log(err);
});
