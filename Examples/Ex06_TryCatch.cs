namespace Lab6.Examples;

public static class Ex06_TryCatch
{
    static void Divide(string sa, string sb)
    {
        try
        {
            int a = int.Parse(sa);
            int b = int.Parse(sb);
            Console.WriteLine($"{a} / {b} = {a / b}");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Алдаа ({ex.GetType().Name}): {ex.Message}");
        }
    }

    public static void Run()
    {
        Divide("20", "4");   // хэвийн
        Divide("20", "0");   // DivideByZeroException
        Divide("abc", "2");  // FormatException
        Console.WriteLine("Програм зогсолгүй үргэлжилсээр байна.");
    }
}
