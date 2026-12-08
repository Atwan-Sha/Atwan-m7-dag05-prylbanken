// Steg 2b · Felläge.
// UPPGIFT: Returnera <div role="alert"> med
//   - <p> som visar meddelande
//   - <Button onClick={onForsokIgen}>Försök igen</Button>   (importera Button från ./Button.tsx)
type FelmeddelandeProps = {
  meddelande: string;
  onForsokIgen: () => void;
};

export default function Felmeddelande({ meddelande, onForsokIgen }: FelmeddelandeProps) {
  void meddelande;
  void onForsokIgen;
  return <div>Felmeddelande kommer här</div>;
}
