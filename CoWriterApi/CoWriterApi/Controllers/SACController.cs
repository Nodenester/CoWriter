using CoWriterApi.Data;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.AspNetCore.Mvc;
using System.Net.Http.Headers;
using System.Text.Json;
using System.Text.RegularExpressions;

namespace CoWriterApi.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class SACController : ControllerBase
    {
        private readonly ILogger<SACController> _logger;
        public SACController(ILogger<SACController> logger) 
        {
            _logger = logger;
        }

        //man måste få lägga till extra info när man andvänder "svara på frågan"

        [HttpPost(Name = "CompleteSentence")]
        public async Task<string> Post(string InpText, string ExtraInfo)
        {
            //add "history" eller ge en lista på vicktiga ord som kanske kan hjälpa den att gissa
            //även basera på rubrik om det finns

            //fixa denna fråga då den inte ärr bra, kanske behöver andvända davinci
            //lägg till exempel
            //kanske bygg in nlp'n i api'n
            //optimera denna    men bygg extentionen och nlp'n förrst
            string Prefix = "Complete this sentence and start with a small letter and end with a . ,use the relevent parts of this information when compleating the sentence: ";

            string SendText = Prefix + ExtraInfo + ":" + InpText;  
            using (var httpClient = new HttpClient())
            {
                using (var request = new HttpRequestMessage(new HttpMethod("POST"), "https://api.openai.com/v1/completions"))
                {
                    request.Headers.TryAddWithoutValidation("Authorization", "Bearer YOUR_OPENAI_API_KEY");

                    request.Content = new StringContent("{\n  \"model\": \"gpt-3.5-turbo\",\n  \"prompt\": \"" + SendText + "\",\n \"max_tokens\": 20,\n  \"temperature\": 0.7\n}");
                    request.Content.Headers.ContentType = MediaTypeHeaderValue.Parse("application/json");

                    var response = await httpClient.SendAsync(request);
                    string jsonstring = await response.Content.ReadAsStringAsync();
                    string Result = JsonSerializer.Deserialize<GptRoot>(jsonstring).choices[0].text;
                    //string[] SplitResult = Result.Split('.');
                    string[] SplitResult = Regex.Split(Result, @"(?<!^)(?=[A-Z])");
                    //if (SplitResult.Length > 1) {
                    //    return SplitResult[1];
                    //}
                    //else
                    //{
                    //    return SplitResult[0];
                    //}
                    return Result;

                }
            }
        }
    }
}
