import { StatusCodes } from "http-status-codes";
import customError from "../errors/index.js";
import { userModel } from "../models/index.js";
import { createPagination, createSort, validateField, toLowerCaseSafe } from "../utility/index.js";

async function getAllUsers(req, res) {
    const count = await userModel.user.count();
    const { take, skip, totalItems, currentPage, totalPages } = createPagination(req.query, count);
    const avaliableFieldsForSort = ["firstName", "lastName", "updatedAt"]
    const { property, type } = createSort(req.query, avaliableFieldsForSort);


    const queryObject = {
        skip,
        take,
        where: {
            role: "USER"
        },
        orderBy: {

        }
    };

    if (property) {
        queryObject.orderBy[property] = type
    }

    const allUsers = await userModel.user.findMany(queryObject);

    res.status(StatusCodes.OK).json({
        msg: "ok",
        users: allUsers,
        currentPage,
        totalItems,
        totalPages
    });
}
async function getSingleUser(req, res) {
    const user = req.user;
    if (!user) {
        throw new customError.NotFoundError("Not found user")
    }
    res.status(StatusCodes.OK).json({ user });
}
async function updateUser(req, res) {
    const user = req.user;
    if (!user) {
        throw new customError.NotFoundError("Not found user")
    }
    const { firstName, lastName } = req.body;

    validateField(firstName, 'first name');
    validateField(lastName, 'last name');

    const userId = user.id;

    const currentUser = await userModel.user.findUnique({
        where: {
            id: userId
        }
    })

    if (!currentUser) {
        throw new customError.NotFoundError("Not found user in bd")
    }

    const updateUser = await userModel.user.update({
        where: {
            id: currentUser.id,
        },
        data: {
            firstName: toLowerCaseSafe(firstName),
            lastName: toLowerCaseSafe(lastName)
        },
    })

    res.status(StatusCodes.OK).json({ user: updateUser });
}
async function deleteUser(req, res) {
    const user = req.user;
    if (!user) {
        throw new customError.NotFoundError("Not found user")
    }

    const deleteUser = await userModel.user.delete({
        where: {
            id: user.id,
        },
    });

    res.status(StatusCodes.OK).json({ msg: "User was deleted", deleteUser });
}

const userControllers = {
    getAllUsers,
    getSingleUser,
    updateUser,
    deleteUser
}

export default userControllers