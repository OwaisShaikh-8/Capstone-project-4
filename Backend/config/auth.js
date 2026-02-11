import { verifyToken } from "./generateToken.js";

const isAuthenticated  = async(req,res,next) =>{
    try {
        const token = req.cookies.token;
        // console.log(token);
        if(!token){
            return res.status(401).json({
                message:"user not authenticated",
                success:false
            })
        }
        
        const decode = verifyToken(token)
        req.user = decode.id
        next();

        

    } catch (error) {
        console.log(error);
        
    }
}
export default isAuthenticated;