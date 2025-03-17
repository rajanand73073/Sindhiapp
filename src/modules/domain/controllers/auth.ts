import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Domain from '../../../models/domain';
import * as bcryptService from '../../../services/bcrypt';
import * as jwtService from '../../../services/jwt';
import Media from '../../../models/media';
import * as mailService from '../../../services/mail';
import * as otpUtils from '../../../utils/otp';
import DomainLanguage from '../../../models/domainLanguage';

export const register = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    let domainNameExists = await Domain.findOne({
      where: {
        domainName: requestData.domainName,
        email: { [Sequelize.Op.ne]: requestData.email },
      },
    });
    if (domainNameExists) {
      return response.status(400).json({
        success: false,
        error: 'The domain name has already been registered',
      });
    }

    let phoneExists = await Domain.findOne({
      where: {
        phone: requestData.phone,
        email: { [Sequelize.Op.ne]: requestData.email },
      },
    });
    if (phoneExists) {
      return response.status(400).json({
        success: false,
        error: 'The phone number has already been registered',
      });
    }

    let domain = await Domain.findOne({
      where: {
        email: requestData.email,
      },
    });
    if (domain && domain.status != 'PENDING') {
      return response.status(400).json({
        success: false,
        error: 'The email address has already been registered',
      });
    }

    requestData.password = bcryptService.hashSync(requestData.password);

    if (domain && domain.status == 'PENDING') {
      await Domain.update(requestData, { where: { email: requestData.email } });
      mailService.sendMail(
        domain.email,
        'Registration OTP',
        `Your otp is ${domain.otp}`,
      );
      return response.status(200).json({
        success: true,
        message: 'An OTP is emailed to you',
        data: { otp: domain.otp },
      });
    }

    const otp = otpUtils.generateOTP(6);
    domain = await Domain.create({ ...requestData, otp });

    mailService.sendMail(
      domain.email,
      'Registration OTP',
      `Your otp is ${domain.otp}`,
    );

    return response.status(200).json({
      success: true,
      message: 'An OTP is emailed to you',
      data: { otp: domain.otp },
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const verifyOtp = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    let domain = await Domain.findOne({
      where: {
        email: requestData.email,
      },
      // include: [{ model: Media }],
    });
    if (!domain) {
      return response.status(400).json({
        success: false,
        error: 'The email address you entered is not registered',
      });
    }
    if (domain.status != 'PENDING') {
      return response.status(400).json({
        success: false,
        error: 'The email address has already been verified',
      });
    }
    if (domain.otp != requestData.otp) {
      return response.status(400).json({
        success: false,
        error: 'Incorrect OTP',
      });
    }

    domain.otp = null;
    domain.status = 'ACTIVE';
    await domain.save();

    const token = jwtService.encode(domain.id);
    domain = domain.toJSON();
    delete domain.password;

    return response
      .status(200)
      .json({ success: true, data: { token, domain } });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const login = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    let domain = await Domain.findOne({
      where: {
        email: requestData.email,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
      },
      // include: [{ model: Media }],
    });
    if (!domain) {
      return response
        .status(400)
        .json({ success: false, error: 'Email does not exist' });
    }

    if (domain.status == 'PENDING') {
      return response
        .status(400)
        .json({ success: false, error: 'Registration is not completed' });
    }

    if (domain.status == 'INACTIVE') {
      return response
        .status(400)
        .json({ success: false, error: 'Account is not active' });
    }

    if (!bcryptService.compareSync(requestData.password, domain.password)) {
      return response
        .status(400)
        .json({ success: false, error: 'Incorrect password' });
    }

    const token = jwtService.encode(domain.id);
    domain = domain.toJSON();
    delete domain.password;

    return response
      .status(200)
      .json({ success: true, data: { token, domain } });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const domainDetail = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;
    let domain = await Domain.findOne({
      where: {
        id: id,
      },
      include: [
        {
          model: DomainLanguage,
          as: 'domainLanguages',
          where: {
            status: { [Sequelize.Op.ne]: 'DELETED' },
          },
        },
      ],
    });

    if (!domain) {
      return response
        .status(400)
        .json({ success: false, error: 'Domain does not exist' });
    }

    domain = domain.toJSON();
    delete domain.password;

    return response.status(200).json({ success: true, data: domain });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
