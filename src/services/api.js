import axios from 'axios';

export const getActivityData = async () => {
  try {
    const response = await axios.post(
      'https://garbhsanskarguru.com/get-activity-iv-list',
      {
        is_response_type: 3,
      },
    );

    console.log('FROM API.JS');
    console.log(response.data);

    return response.data;
  } catch (error) {
    console.log('API ERROR', error);

    return {
      status: false,
      message: 'API Exception',
    };
  }
};
