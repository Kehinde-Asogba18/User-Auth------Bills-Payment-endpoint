require("dotenv").config();
const axios = require("axios");
const { genReqID } = require("../utils/utils");

const buyVariousDataPlan = async (body) => {
  try {
    const res = await axios.post(
      `${process.env.VTPASS_BASE_URL}/pay`,
      {
        request_id: genReqID(),
        serviceID: body.serviceID,
        billersCode: body.billersCode,
        variation_code: body.variation_code,
        phone: body.phone,
        amount : body.amount
      },
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.VTPASS_API_KEY,
          "secret-key": process.env.VTPASS_SECRET_KEY,
        },
      }
    );
    return res.data;

  } catch (error) {
    console.log(error);
  }
};

const purchaseVariousAirtime = async (body) => {
  try {
    const response = await axios.post(
      // `${process.env.VTPASS_BASE_URL}/pay`,
      'https://sandbox.vtpass.com/api/pay',
      {
        request_id: genReqID(),
        serviceID: body.serviceID,
        amount: parseInt(body.amount),
        phone: body.phone,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.VTPASS_API_KEY,
          "secret-key": process.env.VTPASS_SECRET_KEY,
        },
      }
    );
    // console.log('seeeeeeee',response.data)
    return response.data;
  } catch (error) {
    console.log("errr", error);
  }
};

const getMeterVerified = async (body) => {
  try {
    const responseFromVerify = await axios.post(
      `${process.env.VTPASS_BASE_URL}/merchant-verify`,
      {
        billersCode: parseInt(body.billersCode),
        serviceID: body.serviceID,
        type: body.type,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.VTPASS_API_KEY,
          "secret-key": process.env.VTPASS_SECRET_KEY,
        },
      }
    );
    return responseFromVerify.data;
  } catch (error) {
    console.log("er", error);
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

const purchaseElectricity = async (body) => {
  try {
    const responseFromVerify = await axios.post(
      `${process.env.VTPASS_BASE_URL}/pay`,
      {
        request_id: genReqID(),
        billersCode: body.billersCode,
        serviceID: body.serviceID,
        variation_code: body.variation_code,
        amount: parseInt(body.amount),
        phone: parseInt(body.phone),
      },
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.VTPASS_API_KEY,
          "secret-key": process.env.VTPASS_SECRET_KEY,
        },
      }
    );
    return responseFromVerify.data;
  } catch (error) {
    console.log(error)
  }
};

const getVariousDataPlans = async () => {
  const res = await axios.get(
    `${process.env.VTPASS_BASE_URL}/service-variations?serviceID=mtn-data`,
    {},
    {
      headers: {
        "Content-Type": "application/json",
        "api-key": process.env.VTPASS_API_KEY,
        "public-key": process.env.VTPASS_PUBLIC_KEY,
      },
    }
  );

  return res.data;
};
const getDataPlans = async () => {
  const res = await axios.get(
    `${process.env.VTPASS_BASE_URL}/service-variations?serviceID=mtn-data`,
    {},
    {
      headers: {
        "Content-Type": "application/json",
        "api-key": process.env.VTPASS_API_KEY,
        "public-key": process.env.VTPASS_PUBLIC_KEY,
      },
    }
  );

  return res.data;
};

const getVariousVariationCodes = async (service) => {
  const responseFromAxiosCall = await axios({
    method: "GET",
    url: `https://sandbox.vtpass.com/api/service-variations?serviceID=${service}`,
    headers: {
      "Content-Type": "application/json",
      "api-key": process.env.VTPASS_API_KEY,
        "public-key": process.env.VTPASS_PUBLIC_KEY,
    },
  });
  return responseFromAxiosCall.data;
};

const  getWaecVariation = async ()=> {
    const res = await axios.get(
    `${process.env.VTPASS_BASE_URL}/service-variations?serviceID=waec-registration`,
    {},
    {
      headers: {
        "Content-Type": "application/json",
        "api-key": process.env.VTPASS_API_KEY,
        "public-key": process.env.VTPASS_PUBLIC_KEY,
      },
    }
  );

  return res.data;
}
// const getVariousVariationCode = async () => {
//   const res = await axios.get(
//     `${process.env.VTPASS_BASE_URL}/service-variations?serviceID=mtn-data`,
//     {},
//     {
//       headers: {
//         "Content-Type": "application/json",
//         "api-key": process.env.VTPASS_API_KEY,
//         "public-key": process.env.VTPASS_PUBLIC_KEY,
//       },
//     }
//   );

//   return res.data;
// };


const purchaseWaecResult= async (body) => {
  try {
      const res = await axios.post(
      `${process.env.VTPASS_BASE_URL}/pay`,
      {
        request_id: genReqID(),
        serviceID: "waec-registration",
        variation_code: body.variation_code,
        phone: parseInt(body.phone),
      },
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.VTPASS_API_KEY,
          "secret-key": process.env.VTPASS_SECRET_KEY,
        },
      }
    );
    return res.data;
  } catch (error) {
    console.log(error)
  }
  
  }
const purchaseWaecRegistration = async (body) => {
  try {
      const res = await axios.post(
      `${process.env.VTPASS_BASE_URL}/pay`,
      {
        request_id: genReqID(),
        serviceID: "waec-registration",
        variation_code: body.variation_code,
        phone: parseInt(body.phone),
      },
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.VTPASS_API_KEY,
          "secret-key": process.env.VTPASS_SECRET_KEY,
        },
      }
    );
    return res.data;
  } catch (error) {
    console.log(error)
  }
  
  }

module.exports = {
  getWaecVariation,
  getDataPlans,
  getVariousDataPlans,
  buyVariousDataPlan,
  purchaseVariousAirtime,
  getMeterVerified,
  purchaseElectricity,
  getVariousVariationCodes,
  // getVariousVariationCodes,
  purchaseWaecRegistration,
  purchaseWaecResult
};
