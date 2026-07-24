import jwt from "jsonwebtoken";
const requiredAuth =(req,res,next) => {     //Express middleware function.
    const authHeader=req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({
            error:"No Token Provided"
        });
    }
    const token=authHeader.split(" ")[1];  //Extract the jwt tokenn
    try{
        const payload=jwt.verify(           //middleware verifies the token using the secret
            token, process.env.JWT_SECRET
        );
        req.teacher = payload;
        next();
    }catch (error){
        return res.status(401).json({
            error:"Invalid or Expired token"
        });
    }
};
export default requiredAuth;