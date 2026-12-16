namespace Lab6.Examples;

// Өөрийн exception класс: Exception-ээс удамшина
public class InsufficientFundsException : Exception
{
    public decimal Shortage { get; }
    public InsufficientFundsException(decimal shortage)
        : base($"Үлдэгдэл хүрэлцэхгүй. Дутуу: {shortage}₮")
    {
        Shortage = shortage;
    }
}

public class Account
{
    public decimal Balance { get; private set; }
    public Account(decimal balance) => Balance = balance;

    public void Withdraw(decimal amount)
    {
        if (amount <= 0)
            throw new ArgumentOutOfRangeException(nameof(amount), "Дүн эерэг байх ёстой.");
        if (amount > Balance)
            throw new InsufficientFundsException(amount - Balance);
        Balance -= amount;
        Console.WriteLine($"{amount}₮ авлаа. Үлдэгдэл: {Balance}₮");
    }
}

public static class Ex08_CustomException
{
    public static void Run()
    {
        var acc = new Account(50000);
        foreach (var amount in new decimal[] { 20000, 45000, -100 })
        {
            try { acc.Withdraw(amount); }
            catch (InsufficientFundsException ex)
            {
                Console.WriteLine($"InsufficientFunds: {ex.Message} (Shortage={ex.Shortage})");
            }
            catch (ArgumentOutOfRangeException ex)
            {
                Console.WriteLine($"ArgumentOutOfRange: {ex.Message}");
            }
        }
    }
}
