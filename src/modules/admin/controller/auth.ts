import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Admin from '../../../models/admin';
import * as bcryptService from '../../../services/bcrypt';
import * as jwtService from '../../../services/jwt';

export const adminRegister = async (request: Request, response: Response) => {
  
  try {
    
      const requestData = request.body;
    let adminExists = await Admin.findOne({
      where: {
        email: requestData.email,
      },
    });
  
    if (adminExists) {
      return response.status(400).json({
        success: false,
        error: 'The email address has already been registered',
      });
    }
  
    requestData.password = bcryptService.hashSync(requestData.password);
  
    let admin = await Admin.create({ ...requestData });
    admin.status = 'ACTIVE';
    await admin.save()

    const token = jwtService.encode(admin.id);
    admin = admin.toJSON();
    delete admin.password;
  
    return response.status(200).json({
      success: true,
      message: 'Admin Successfully Registered',
      data:{admin,token}
    });
  } catch (error) {
    console.log("Error",error);
    return response.status(500).json({ success: false, error: error.message });
  }
};

export const adminLogin = async (request:Request,response:Response) =>{
    try {
        const requestData = request.body;
    
        let admin = await Admin.findOne({
          where: {
            email: requestData.email,
            status: {
              [Sequelize.Op.ne]: 'DELETED',
            },
          },
        });
        if (!admin) {
          return response
            .status(400)
            .json({ success: false, error: 'Email does not exist' });
        }
    
        if (!bcryptService.compareSync(requestData.password, admin.password)) {
          return response
            .status(400)
            .json({ success: false, error: 'Incorrect password' });
        }
    
        const token = jwtService.encode(admin.id);
        admin = admin.toJSON();
        delete admin.password;
    
        return response
          .status(200)
          .json({ success: true, data: { token, admin } });
      } catch (e) {
        console.log(e);
        return response.status(500).json({ success: false, error: e.message });
      }
};
   



    
