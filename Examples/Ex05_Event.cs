namespace Lab6.Examples;

public class Thermometer
{
    // event нь delegate дээр суурилсан, гаднаас зөвхөн += / -= хийх боломжтой
    public event Action<int>? TooHot;

    public void SetTemperature(int t)
    {
        Console.WriteLine($"Температур: {t}°C");
        if (t > 30) TooHot?.Invoke(t);   // захиалагч байвал мэдэгдэнэ
    }
}

public static class Ex05_Event
{
    public static void Run()
    {
        var th = new Thermometer();
        th.TooHot += t => Console.WriteLine($"  -> Анхааруулга: {t}°C хэт халуун!");
        th.TooHot += t => Console.WriteLine("  -> Сэнс асаалаа.");

        th.SetTemperature(25);
        th.SetTemperature(35);
    }
}
