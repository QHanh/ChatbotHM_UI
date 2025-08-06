interface SendMessageParams {
  session_id: string;
  message: string;
  model_choice: string;
  image_url?: string;
}

export const sendMessage = async ({
  session_id,
  message,
  model_choice,
  image_url,
}: SendMessageParams) => {
  const url = new URL('http://103.97.127.61:8008/chat');
  if (session_id) {
    url.searchParams.append('session_id', session_id);
  }

  const response = await fetch(url.toString(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      model_choice,
      image_url: image_url || '',
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.detail || 'Failed to send message');
  }

  return response.json();
};