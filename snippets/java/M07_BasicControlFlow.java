class BasicControlFlow {
    public static void main(String[] args) {
        int x = 0;

        switch (x) {
            case 0 ->
                System.out.println("The value is 0");
            case 1 ->
                System.out.println("The value is 1");
            case 2 ->
                System.out.println("The value is 2");
            default ->
                System.out.println("The value is something else");
        }
    }
}
