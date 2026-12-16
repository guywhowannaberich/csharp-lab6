namespace Lab6.Examples;

public static class Ex09_CheckedFilter
{
    public static void Run()
    {
        int max = int.MaxValue;

        int wrapped = unchecked(max + 1);        // хэтрэлтийг шалгахгүй
        Console.WriteLine($"unchecked: {max} + 1 = {wrapped}");

        try
        {
            int result = checked(max + 1);       // хэтрэлт гарвал алдаа шиднэ
            Console.WriteLine(result);
        }
        catch (OverflowException ex)
        {
            Console.WriteLine($"checked:   OverflowException - {ex.Message}");
        }

        // Exception filter (when) ба дахин шидэх (rethrow)
        foreach (var code in new[] { 404, 500 })
        {
            try
            {
                try
                {
                    throw new HttpLikeException(code);
                }
                catch (HttpLikeException e) when (e.Code == 404)
                {
                    Console.WriteLine($"when filter: {e.Code} хуудас олдсонгүй - энд шийдэв");
                }
            }
            catch (HttpLikeException e)
            {
                Console.WriteLine($"Гадна талын catch: {e.Code} серверийн алдаа");
            }
        }
    }
}

public class HttpLikeException(int code) : Exception($"HTTP {code}")
{
    public int Code { get; } = code;
}
