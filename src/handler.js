exports.hello = async (event) => {
  const response = {
    message: 'Hello from AWS Lambda!',
    requestId: event.requestContext?.requestId || null,
    timestamp: new Date().toISOString(),
    path: event.requestContext?.http?.path || event.path,
    method: event.requestContext?.http?.method || event.httpMethod,
    query: event.queryStringParameters || {},
  };

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
    body: JSON.stringify(response),
  };
};