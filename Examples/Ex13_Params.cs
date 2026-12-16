namespace Lab6.Examples;

public static class Ex13_Params
{
    // params: хувьсах тооны аргумент хүлээн авна
    static int Sum(params int[] numbers)
    {
        int total = 0;
        foreach (var x in numbers) total += x;
        return total;
    }

    static void Print(string title, params object[] items)
    {
        Console.WriteLine($"{title}: {string.Join(" | ", items)} (нийт {items.Length})");
    }

    public static void Run()
    {
        Console.WriteLine($"Sum()              = {Sum()}");
        Console.WriteLine($"Sum(5)             = {Sum(5)}");
        Console.WriteLine($"Sum(1, 2, 3, 4, 5) = {Sum(1, 2, 3, 4, 5)}");
        Console.WriteLine($"Sum(new[]{{10,20}})  = {Sum(new[] { 10, 20 })}");
        Print("Холимог", 1, "текст", 3.14, true, 'A');
    }
}
