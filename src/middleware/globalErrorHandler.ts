import { Request,Response,NextFunction } from "express"

const globalErrorHandler=(
    err:any,
    req:Request,
    res:Response,
    next:NextFunction
)=>{
    let statuscode=err.statusCode ?? 500;
    let message = err.message ||"Internal Server Error";
    let errDetails=err;
    res.status(statuscode).send({
        message,
        error:errDetails
    })

}
export default globalErrorHandler;