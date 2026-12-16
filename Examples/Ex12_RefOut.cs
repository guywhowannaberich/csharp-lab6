namespace Lab6.Examples;

public static class Ex12_RefOut
{
    static void ByValue(int x) { x = x * 10; }          // хуулбар өөрчлөгдөнө
    static void ByRef(ref int x) { x = x * 10; }        // эх хувьсагч өөрчлөгдөнө
    static void Swap(ref int a, ref int b) { (a, b) = (b, a); }

    // out: функц утгыг заавал оноож буцаана
    static void MinMax(int[] arr, out int min, out int max)
    {
        min = arr.Min();
        max = arr.Max();
    }

    // in: зөвхөн унших зориулалттай reference
    static double Length(in (double X, double Y) p) => Math.Sqrt(p.X * p.X + p.Y * p.Y);

    public static void Run()
    {
        int n = 5;
        ByValue(n);
        Console.WriteLine($"ByValue дараа n = {n}");
        ByRef(ref n);
        Console.WriteLine($"ByRef дараа   n = {n}");

        int a = 1, b = 2;
        Swap(ref a, ref b);
        Console.WriteLine($"Swap дараа a = {a}, b = {b}");

        MinMax(new[] { 7, 2, 9, 4 }, out int mn, out int mx);
        Console.WriteLine($"MinMax: min = {mn}, max = {mx}");

        if (int.TryParse("123", out int parsed))
            Console.WriteLine($"TryParse амжилттай: {parsed}");
        if (!int.TryParse("12a", out _))
            Console.WriteLine("TryParse(\"12a\") амжилтгүй");

        Console.WriteLine($"in параметр: |(3,4)| = {Length((3, 4))}");
    }
}
