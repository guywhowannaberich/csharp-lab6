namespace Lab6.Examples;

public static class Ex04_Lambda
{
    public static void Run()
    {
        // Anonymous method
        Operation sub = delegate (int a, int b) { return a - b; };
        Console.WriteLine($"Anonymous sub(9, 4) = {sub(9, 4)}");

        // Lambda илэрхийлэл
        Operation pow = (a, b) => (int)Math.Pow(a, b);
        Console.WriteLine($"Lambda pow(2, 10)   = {pow(2, 10)}");

        // Бэлэн generic delegate-ууд
        Func<double, double, double> avg = (x, y) => (x + y) / 2;
        Action<string> greet = name => Console.WriteLine($"Сайн уу, {name}!");
        Predicate<int> isEven = n => n % 2 == 0;

        Console.WriteLine($"Func avg(7, 8)      = {avg(7, 8)}");
        greet("Оюутан");
        Console.WriteLine($"Predicate isEven(7) = {isEven(7)}");

        // Lambda нь гадаад хувьсагчийг барьж авдаг (closure)
        int counter = 0;
        Action inc = () => counter++;
        inc(); inc(); inc();
        Console.WriteLine($"Closure counter     = {counter}");

        var nums = new List<int> { 5, 12, 8, 3, 20 };
        Console.WriteLine("10-аас их        : " + string.Join(", ", nums.FindAll(x => x > 10)));
    }
}
