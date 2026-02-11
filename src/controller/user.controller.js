import { read, write } from "../helpers/file.controller.js"

const getAllUser = async (req, res) => {
    try {
        const users = await read();
        return res.status(200).json({
            statusCode: 200,
            message: 'success',
            data: users
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Internal server error"
        })
    }
}
const getByUserId = async (req, res) => {
    try {
        const id = +req.params.id;
        const data = await read();
        const user = data.find(e => e?.id === id);
        if (!user) {
            return res.status(404).json({
                statusCode: 404,
                message: 'Not fount'
            })
        }
        return res.status(200).json({
            statusCode: 200,
            message: "success",
            data: user
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || "Internal server error"
        })
    }
}

const addUser = async (req, res) => {
    try {
        let data = await read();
        let body = req.body;
        if (!body || Object.keys(body).length === 0) {
            return res.status(400).json({
                statusCode: 400,
                message: "Ma'lumot yuborilmadi"
            });
        }
        let newUser = { id: !data.length ? 1 : data.at(-1).id + 1, ...body };
        data.push(newUser)
        await write(data);
        return res.status(201).json({
            statusCode: 201,
            message: 'Success',
            data: newUser
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Internal server error"
        })
    }
}

const updateUser = async (req, res) => {
    try {
        const data = await read();
        const id = +req.params.id;
        const index = data.findIndex(e => e.id === id);
        if (index === -1) {
            return res.status(404).json({
                statusCode: 404,
                message: 'Not fount'
            })
        }
        const body = req.body;
        if (!body || Object.keys(body).length === 0) {
            return res.status(400).json({
                statusCode: 400,
                message: "Ma'lumot yuborilmadi"
            });
        }
        data[index] = { ...data[index], ...body };
        await write(data);
        res.status(200).json({
            statusCode: 200,
            message: 'success',
            data: data[index]
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Internal server error"
        })
    }
}

const deleted = async (req, res) => {
    try {
        const id = +req.params.id;
        const data = await read();
        const index=data.findIndex(e=>e.id===id);
       if (index === -1) {
            return res.status(404).json({
                statusCode: 404,
                message: 'Not fount'
            })
        }
        data.splice(index,1);
        await write(data);
        res.status(200).json({
            statusCode:200,
            message:'success',
            data:{}
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Internal server error"
        })
    }

}


export { getAllUser, getByUserId, addUser, updateUser, deleted }