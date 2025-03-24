import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import sequelize from '../../../services/sequelize';
import * as constants from '../../../utils/constant';
import Question from '../../../models/question';
import Option from '../../../models/option';

export const addQuestion = async (request: Request, response: Response) => {
  const transaction = await sequelize.transaction();
  try {
    const requestData = request.body;
    if (requestData.audio) {
      let audioQuestion = await Question.findOne({
        where: {
          category: requestData.category,
          audio: requestData.audio,
          type: requestData.type,
          status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
        },
      });

      if (audioQuestion) {
        return response
          .status(400)
          .json({ success: false, Error: 'This Audio Question already Exist' });
      }

      audioQuestion = await Question.create(
        {
          category: requestData.category,
          audio: requestData.audio,
          type: requestData.type,
          question: requestData.question,
        },
        { transaction },
      );

      let options = requestData.options.map((opt) => {
        return {
          questionId: audioQuestion.id,
          optionText: opt.optionText,
          isCorrect: opt.isCorrect,
        };
      });
      await Option.bulkCreate(options, { transaction });
      await transaction.commit();
      return response.status(200).json({ success: true, data: audioQuestion });
    }

    let question = await Question.findOne({
      where: {
        category: requestData.category,
        question: requestData.question,
        type: requestData.type,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
      },
    });

    if (question) {
      return response
        .status(400)
        .json({ success: false, error: 'This Question already Exist' });
    }

    question = await Question.create(
      {
        category: requestData.category,
        question: requestData.question,
        type: requestData.type,
      },
      { transaction },
    );

    if (requestData.type === 'MCQ' && requestData.options.length < 4) {
      return response
        .status(400)
        .json({ success: false, error: 'MCQ Question must have 4 options' });
    }

    if (requestData.type === 'MCQ') {
      let options = requestData.options.map((opt) => {
        if (!opt.optionText || !opt.isCorrect) {
          return response.status(400).json({
            success: false,
            error: 'Option text and isCorrect are required',
          });
        }
      });

      options = requestData.options.map((opt) => {
        return {
          questionId: question.id,
          optionText: opt.optionText,
          isCorrect: opt.isCorrect,
        };
      });
      options = await Option.bulkCreate(options, { transaction });
      await transaction.commit();
      return response
        .status(200)
        .json({ success: true, data: { question, options } });
    }

    if (requestData.type === 'Drag & Drop' && requestData.options.length < 4) {
      return response.status(400).json({
        success: false,
        error: 'Drag & Drop Question must have 4 options',
      });
    }
    if (requestData.type === 'Drag & Drop') {
      let options = requestData.options.map((opt) => {
        if (!opt.optionText || !opt.correctPosition) {
          return response.status(400).json({
            success: false,
            error: 'Option text and correctPosition are required',
          });
        }
      });

      options = requestData.options.map((opt) => {
        return {
          questionId: question.id,
          optionText: opt.optionText,
          correctPosition: opt.correctPosition,
        };
      });

      options = await Option.bulkCreate(options, { transaction });
      await transaction.commit();
      return response
        .status(200)
        .json({ success: true, data: { question, options } });
    }

    if (requestData.type === 'Match' && requestData.options.length < 4) {
      return response.status(400).json({
        success: false,
        error: 'Match Question must have 4 options',
      });
    }

    if (requestData.type === 'Match') {
      let options = requestData.options.map((opt) => {
        if (!opt.questionItem || !opt.answerItem) {
          return response.status(400).json({
            success: false,
            error: 'QuestionItem  and AnswerItem are required',
          });
        }
      });

      options = requestData.options.map((opt) => {
        return {
          questionId: question.id,
          questionItem: opt.questionItem,
          answerItem: opt.answerItem,
        };
      });
      options = await Option.bulkCreate(options, { transaction });
      await transaction.commit();
      return response
        .status(200)
        .json({ success: true, data: { question, options } });
    }

    if (requestData.type === 'rearrange' && requestData.options.length < 4) {
      return response.status(400).json({
        success: false,
        error: 'rearrange Question must have 4 options',
      });
    }
    if (requestData.type === 'rearrange') {
      let options = requestData.options.map((opt) => {
        if (!opt.optionText || !opt.orderIndex) {
          return response.status(400).json({
            success: false,
            error: 'Option text and orderIndex are required',
          });
        }
      });
      options = requestData.options.map((opt) => {
        return {
          questionId: question.id,
          optionText: opt.optionText,
          orderIndex: opt.orderIndex,
        };
      });

      await Option.bulkCreate(options, { transaction });
      await transaction.commit();
      return response
        .status(200)
        .json({ success: true, data: { question, options } });
    }

    if (requestData.type === 'True/False' && requestData.options.length < 2) {
      return response.status(400).json({
        success: false,
        error: 'True/False Question must have 2 options',
      });
    }

    if (requestData.type === 'True/False') {
      let options = requestData.options.map((opt) => {
        if (!opt.isCorrect) {
          return response
            .status(400)
            .json({ success: false, error: ' isCorrect are required' });
        }
      });
      options = requestData.options.map((opt) => {
        return {
          questionId: question.id,
          isCorrect: opt.isCorrect,
        };
      });
      options = await Option.bulkCreate(options, { transaction });
      await transaction.commit();
      return response
        .status(200)
        .json({ success: true, data: { question, options } });
    }
  } catch (e) {
    console.log(e);
    await transaction.rollback();
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const editQuestion = async (request: Request, response: Response) => {
  try {
    const { category, question, type, audio, id } = request.body;

    let existingQuestion = await Question.findOne({
      where: { id, status: { [Sequelize.Op.ne]: constants.STATUS_DELETED } },
    });

    if (!existingQuestion) {
      return response
        .status(400)
        .json({ success: false, error: 'Question not found' });
    }

    if (type === 'audio' && audio && audio !== existingQuestion.audio) {
      const existingAudio = await Question.findOne({
        where: {
          category,
          audio,
          type: 'audio',
          status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
        },
      });

      if (existingAudio) {
        return response.status(400).json({
          success: false,
          error: 'This Audio Question already exists',
        });
      }
    }

    await Question.update(
      { category, question, type, ...(audio && { audio }) },
      { where: { id } },
    );

    return response
      .status(200)
      .json({ success: true, message: 'Question updated successfully' });
  } catch (e) {
    console.error(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const getQuestion = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;

    const question = await Question.findOne({
      where: {
        id,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
      },
      include: [{ foreignKey: 'questionId', model: Option }],
    });

    if (!question) {
      return response
        .status(400)
        .json({ success: false, error: 'Question not found' });
    }

    return response.status(200).json({ success: true, data: question });
  } catch (e) {
    console.error(e);
    return response.status(400).json({ success: false, error: e.message });
  }
};

export const listQuestion = async (request: Request, response: Response) => {
  try {
    const questions = await Question.findAll({
      where: { status: { [Sequelize.Op.ne]: constants.STATUS_DELETED } },
    });

    return response.status(200).json({ success: true, data: questions });
  } catch (e) {
    console.error(e);
    return response.status(400).json({ success: false, error: e.message });
  }
};

export const removeQuestion = async (request: Request, response: Response) => {
  const transaction = await sequelize.transaction();
  try {
    const { id } = request.body;
    let question = await Question.findOne({
      where: {
        id,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
      },
    });

    if (!question) {
      return response
        .status(400)
        .json({ success: false, error: 'Question not found' });
    }

    await question.update(
      { status: constants.STATUS_DELETED },
      { transaction },
    );

    const optionCount = await Option.count({ where: { questionId: id } });

    if (optionCount > 0) {
      await Option.update(
        { status: constants.STATUS_DELETED },
        { where: { questionId: id }, transaction },
      );
    }

    await transaction.commit();

    return response.status(200).json({ success: true, data: null });
  } catch (e) {
    console.error(e);
    await transaction.rollback();
    return response.status(400).json({ success: false, error: e.message });
  }
};

export const editOption = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    let option = await Option.findOne({
      where: { id: requestData.id, questionId: requestData.questionId },
    });

    if (!option) {
      return response
        .status(400)
        .json({ success: false, error: 'Option not found' });
    }

    await option.update(requestData);

    return response.status(200).json({ success: true, data: option });
  } catch (e) {
    console.error(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const getOption = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;

    const option = await Option.findOne({
      where: {
        id,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
      },
    });

    if (!option) {
      return response
        .status(400)
        .json({ success: false, error: 'Option not found' });
    }

    return response.status(200).json({ success: true, data: option });
  } catch (e) {
    console.error(e);
    return response.status(400).json({ success: false, error: e.message });
  }
};
