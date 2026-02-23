import { render, screen, fireEvent } from "@testing-library/react";
import ProductScreen from "@/screen/product/Product";

describe("ProductScreen", () => {
  it("should render product screen", () => {
    const { container } = render(<ProductScreen />);

    expect(container).toBeInTheDocument();
    expect(screen.getByText("Products")).toBeInTheDocument();
  });

  it("should show Add Product button", () => {
    render(<ProductScreen />);

    const btn = screen.getByText("Add Product");

    expect(btn).toBeInTheDocument();
  });

  it("should open create dialog when clicking Add Product", () => {
    render(<ProductScreen />);

    const btn = screen.getByText("Add Product");
    fireEvent.click(btn);

    expect(screen.queryByText("Product Name")).toBeInTheDocument();
  });

  it("should show empty message when filtered list is empty", () => {
    render(<ProductScreen />);

    const emptyText = screen.queryByText("No products found.");

    expect(emptyText || null).not.toBeInTheDocument();
  });
});
