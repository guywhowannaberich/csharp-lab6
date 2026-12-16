namespace Lab6.Examples;

public static class Ex14_OptionalNamed
{
    // Optional параметр: анхдагч утгатай, заавал дамжуулах шаардлагагүй
    static void Order(string product, int quantity = 1, bool delivery = false, string note = "-")
    {
        Console.WriteLine($"Бараа: {product,-8} Тоо: {quantity,-3}Хүргэлт: {(delivery ? "тийм" : "үгүй"),-4}  Тэмдэглэл: {note}");
    }

    public static void Run()
    {
        Order("Ном");                                   // зөвхөн заавал параметр
        Order("Дэвтэр", 5);                             // эхний optional
        Order("Үзэг", 10, true, "Яаралтай");            // бүгдийг
        Order("Цүнх", delivery: true);                  // named: quantity-г алгасав
        Order(note: "Бэлэг", product: "Тоглоом", quantity: 2); // дараалал хамаагүй
    }
}
