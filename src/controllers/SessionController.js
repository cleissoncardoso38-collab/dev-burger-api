import * as Yup from 'yup';
import User from '../app/models/User.js';
import bcrypt from 'bcrypt';

class SessionController {
    async store(req, res) {
        const schema = Yup.object({
            email: Yup.string().email().required(),
            password: Yup.string().min(6).required(),
        })

        const isValid = await schema.isValid(req.body, { strict: true });

        const invalidEmailOrPassword = () => {
            return res.status(400)
                .json({ error: "Incorrect email or password!" });
        }

        if (!isValid) {
            invalidEmailOrPassword()
        }
        const { email, password } = req.body;

        const existingUser = await User.findOne({
            where: {
                email,
            }
        });
        if (!existingUser) {
            invalidEmailOrPassword()
        }
        const isPasswordCorrect = await bcrypt.compare(
            password, existingUser.password_hash);
        if (!isPasswordCorrect) {
            invalidEmailOrPassword()
        }

        return res.status(200).json({
            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            admin: existingUser.admin,

        });
    }
}

export default new SessionController();