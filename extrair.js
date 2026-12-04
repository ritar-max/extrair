import java.util.Scanner;

public class extrair {

    String nome;
    String data;
    String local;

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
"
        extrair meuEvento = new extrair();

        System.out.print("Digite o nome do evento: ");
        meuEvento.nome = teclado.nextLine();

        System.out.print("Digite a data do evento: ");
        meuEvento.data = teclado.nextLine();

        System.out.print("Digite o local do evento: ");
        meuEvento.local = teclado.nextLine();

        extrairEExibir(meuEvento);

        teclado.close();
    }

    public static void extrairEExibir(extrair evento) {
        String nomeExtraido = evento.nome;
        String dataExtraida = evento.data;
        String localExtraido = evento.local;

        System.out.println("\n=== EXIBIÇÃO DO EVENTO ===");
        System.out.println("Nome: " + nomeExtraido);
        System.out.println("Data: " + dataExtraida);
        System.out.println("Local: " + localExtraido);
    }
}