import { StatusCodes } from "http-status-codes";

const foo = async (req, res) => {
    res.status(StatusCodes.OK).json({ msg: "foo" });
}

const bar = async (req, res) => {
    res.status(StatusCodes.OK).json({ msg: "bar" });
}

const fooBarControllers = {
    foo,
    bar,
}

export default fooBarControllers
