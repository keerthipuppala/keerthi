package in.ashokit.Controller;

import in.ashokit.dto.ChatRequest;
import in.ashokit.service.GeminiAIChatClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class GeminiAIChatController {
    @Autowired
    private GeminiAIChatClient service;

    public GeminiAIChatController(GeminiAIChatClient service) {
        this.service = service;
    }
    @PostMapping("/chat")
    public String chat(@RequestBody ChatRequest request){
        return service.answer(request.question());
    }
}
