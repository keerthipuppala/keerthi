package in.ashokit.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class GeminiAIChatClient {
    private ChatClient chatClient;
    public GeminiAIChatClient(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    public String answer(String question){
        String answer = chatClient.prompt()
                .system("""
                        Explain the concepts using : 
                        generate the code if needed
                        Step by step explanation
                        Assume that the user like a beginner
                        """)
                .user(question)
                .call()
                .content();
        return answer;
    }
}
