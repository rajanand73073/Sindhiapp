import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Question from '../../../models/question';
import Option from '../../../models/option';

export const get = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;
    const question = await Question.findOne({
      where: {
        id: id,
        status: 'ACTIVE',
      },
      include: [{ foreignKey: 'questionId', model: Option }],
    });
    if (!question) {
      return response.status(400).json({
        success: false,
        error: 'Question not found',
      });
    }
    return response.status(200).json({
      success: true,
      data: question,
    });
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const listByCategory = async (request: Request, response: Response) => {
  try {
    const { category } = request.body;
    const questions = await Question.findAll({
      where: {
        category: category,
        status: 'ACTIVE',
      },
    });
    if (!questions) {
      return response.status(400).json({
        success: false,
        error: 'Questions not found',
      });
    }
    return response.status(200).json({
      success: true,
      data: questions,
    });
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const listByType = async (request: Request, response: Response) => {
  try {
    const { type } = request.body;
    const questions = await Question.findAll({
      where: {
        type,
        status: 'ACTIVE',
      },
    });
    if (!questions) {
      return response.status(400).json({
        success: false,
        error: 'Questions not found',
      });
    }
    return response.status(200).json({
      success: true,
      data: questions,
    });
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const validateMCQ = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    const { questionId, selectedOptionId } = requestData;

    const correctOption = await Option.findOne({
      where: {
        questionId: questionId,
        isCorrect: true,
      },
      attributes: ['id'],
    });

    if (!correctOption) {
      return response.status(400).json({
        success: false,
        error: 'Correct option not found',
      });
    }

    const isCorrect = correctOption.id === selectedOptionId;

    if (isCorrect) {
      return response.status(200).json({
        success: true,
        message: 'Correct answer',
      });
    } else {
      return response.status(200).json({
        success: false,
        message: 'Incorrect answer',
      });
    }
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const validateDragAndDrop = async (
  request: Request,
  response: Response,
) => {
  try {
    const requestData = request.body;
    const { questionId, userAnswers } = requestData;

    const correctOptions = await Option.findAll({
      where: { questionId },
      attributes: ['id', 'correctPosition'],
    });

    const correctPositions = new Map();
    correctOptions.forEach((option) => {
      correctPositions.set(option.id, option.correctPosition);
    });

    userAnswers.map(({ optionId, position }) => {
      const correctPosition = correctPositions.get(optionId) || null;
      const isPositionCorrect = position === correctPosition;
      if (!isPositionCorrect) {
        return response.status(400).json({
          success: false,
          message: 'Incorrect answer',
        });
      }
    });

    return response.status(200).json({
      success: true,
      message: 'Correct answer',
    });
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const validateMatching = async (
  request: Request,
  response: Response,
) => {
  try {
    const requestData = request.body;
    const { questionId, userAnswers } = requestData;
    const correctOptions = await Option.findAll({
      where: { questionId },
      attributes: ['id', 'questionItem', 'answerItem'],
    });
    const correctPairs = new Map();
    correctOptions.forEach((option) => {
      correctPairs.set(option.id, option.answerItem);
    });
    userAnswers.map(({ selectedId, answerItem }) => {
      const correctOptionItem = correctPairs.get(selectedId) || null;
      const isOptionItemCorrect = answerItem === correctOptionItem;
      if (!isOptionItemCorrect) {
        return response.status(400).json({
          success: false,
          message: 'Incorrect answer',
        });
      }
    });

    return response.status(200).json({
      success: true,
      message: 'Correct answer',
    });
  } catch (error) {
    console.log('Error', error);
    return response.status(500).json({ success: false, error: error.message });
  }
};

export const validateRearrange = async (
  request: Request,
  response: Response,
) => {
  try {
    const requestData = request.body;
    const { questionId, userAnswers } = requestData;
    const correctOptions = await Option.findAll({
      where: { questionId },
      attributes: ['id', 'orderIndex'],
    });
    const correctOrder = new Map();
    correctOptions.forEach((option) => {
      correctOrder.set(option.id, option.orderIndex);
    });
    userAnswers.map(({ optionId, orderIndex }) => {
      const correctOrderIndex = correctOrder.get(optionId) || null;
      const isOrderIndexCorrect = orderIndex === correctOrderIndex;
      if (!isOrderIndexCorrect) {
        return response.status(400).json({
          success: false,
          message: 'Incorrect answer',
        });
      }
    });
    return response.status(200).json({
      success: true,
      message: 'Correct answer',
    });
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const validateTrueFalse = async (
  request: Request,
  response: Response,
) => {
  try {
    const requestData = request.body;
    const { questionId, selectedOptionId } = requestData;
    const correctOption = await Option.findOne({
      where: {
        questionId: questionId,
      },
      attributes: ['id'],
    });
    if (!correctOption) {
      return response.status(400).json({
        success: false,
        error: 'Correct option not found',
      });
    }
    const isCorrect = correctOption.id === selectedOptionId;
    if (isCorrect) {
      return response.status(200).json({
        success: true,
        message: 'Correct answer',
      });
    } else {
      return response.status(400).json({
        success: false,
        message: 'Incorrect answer',
      });
    }
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const validateAudio = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    const { questionId, selectedOptionId } = requestData;
    const correctOption = await Option.findOne({
      where: {
        questionId: questionId,
        isCorrect: true,
      },
      attributes: ['id'],
    });
    if (!correctOption) {
      return response.status(400).json({
        success: false,
        error: 'Correct option not found',
      });
    }
    const isCorrect = correctOption.id === selectedOptionId;
    if (isCorrect) {
      return response.status(200).json({
        success: true,
        message: 'Correct answer',
      });
    } else {
      return response.status(400).json({
        success: false,
        message: 'Incorrect answer',
      });
    }
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
