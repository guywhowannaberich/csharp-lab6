namespace Lab6.Examples;

public delegate void Notify(string message);

public static class Ex03_Multicast
{
    static void ToConsole(string m) => Console.WriteLine($"[Console] {m}");
    static void ToLog(string m) => Console.WriteLine($"[Log]     {m}");
    static void ToMail(string m) => Console.WriteLine($"[Mail]    {m}");

    public static void Run()
    {
        Notify n = ToConsole;
        n += ToLog;                      // жагсаалтад нэмнэ
        n += ToMail;
        Console.WriteLine($"Бүртгэлтэй функцийн тоо: {n!.GetInvocationList().Length}");
        n("Захиалга бүртгэгдлээ");      // гурвууланг дарааллаар нь дуудна

        n -= ToLog;                     // жагсаалтаас хасна
        Console.WriteLine($"ToLog хассаны дараа: {n!.GetInvocationList().Length}");
        n("Төлбөр хийгдлээ");
    }
}
