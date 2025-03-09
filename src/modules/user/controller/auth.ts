import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import * as bcryptService from '../../../services/bcrypt';
const { Op } = Sequelize;
import * as jwtService from '../../../services/jwt';
import User from '../../../models/user';

export const userRegister = async (request: Request, response: Response) => {
  
  try {
    
      const requestData = request.body;
    let userExists = await User.findOne({
      where: {
        email: requestData.email,
      },
    });
  
    if (userExists) {
      return response.status(400).json({
        success: false,
        error: 'The email address has already been registered',
      });
    }
  
    
    if (requestData.password !== requestData.reenteredpassword) {
        return response.status(400).json({
            success: false,
            error: 'Password Not Matched',
          });
    }
    
    requestData.password = bcryptService.hashSync(requestData.password);


    const {reenteredpassword,...usertData} = requestData
    let user = await User.create({ ...usertData });
    user.status = 'ACTIVE';
    await user.save()

    const token = jwtService.encode(user.id);
    user = user.toJSON();
    delete user.password;
  
    return response.status(200).json({
      success: true,
      message: 'Admin Successfully Registered',
      data:{user,token}
    });
  } catch (error) {
    console.log("Error",error);
    return response.status(500).json({ success: false, error: error.message });
  }
};

export const Login = async (request:Request,response:Response) =>{
    try {
        const requestData = request.body;
    
        let user = await User.findOne({
          where: {
            [Op.or] : [
            {email: requestData.email,
            status: {
              [Sequelize.Op.ne]: 'DELETED',
            },
          },
          {
             phone: requestData.phone 
          }
          ]
          },
        });
        if (!user) {
          return response
            .status(400)
            .json({ success: false, error: 'Email or Phone Number does not exist' });
        }
    
        if (!bcryptService.compareSync(requestData.password, user.password)) {
          return response
            .status(400)
            .json({ success: false, error: 'Incorrect password' });
        }
    
        const token = jwtService.encode(user.id);
        user = user.toJSON();
        delete user.password;
    
        return response
          .status(200)
          .json({ success: true, data: { token, user } });
      } catch (e) {
        console.log("Error",e);
        return response.status(500).json({ success: false, error: e.message });
      }
    };
    
    


