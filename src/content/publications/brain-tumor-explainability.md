---
title: "From Explanations to Architecture: Explainability-Driven CNN Refinement for Brain Tumor Classification in MRI"
type: conference
authors:
  - "Rajan Das Gupta"
  - "Imrul Hasan Showmick"
  - "Lei Wei"
  - "Mushfiqur Rahman Abir"
  - "Shanjida Akter"
  - "Yeasin Rahat"
  - "Jakir Hossen"
venue: "Proceedings of the 2026 6th International Conference on Bioinformatics and Intelligent Computing"
year: 2026
date: 2026-03-13
location: "BIC 2026, Dongguan, China"
pages: "853–860"
publisher: "ACM"
links:
  doi: "https://doi.org/10.1145/3809986.3810119"
bibtex: |
  @inproceedings{gupta2026explanations,
    title = {{From Explanations to Architecture: Explainability-Driven CNN Refinement for Brain Tumor Classification in MRI}},
    author = {Gupta, Rajan Das and Showmick, Imrul Hasan and Wei, Lei and Abir, Mushfiqur Rahman and Akter, Shanjida and Rahat, Yeasin and Hossen, Jakir},
    booktitle = {Proceedings of the 2026 6th International Conference on Bioinformatics and Intelligent Computing},
    pages = {853--860},
    publisher = {ACM},
    year = {2026},
    doi = {10.1145/3809986.3810119}
  }
---

Recent brain tumor classification methods often report high accuracy but rely on deep, over-parameterized architectures with limited interpretability, making it difficult to determine whether predictions are driven by tumor-relevant evidence or spurious cues such as background artifacts or normal tissue. We propose an explainable convolutional neural network (CNN) framework that enhances model transparency without sacrificing classification accuracy. This approach supports more trustworthy AI in healthcare and contributes to SDG 3: Good Health and Well-being by enabling more dependable MRI-based brain tumor diagnosis and earlier detection. Rather than using explainable AI solely for post hoc visualization, we employ Grad-CAM to quantify layer-wise relevance and guide the removal of low-contribution layers, reducing unnecessary depth and parameters while encouraging attention to discriminative tumor regions. We further validate the model’s decision rationale using complementary explainability methods, combining Grad-CAM for spatial localization with SHAP and LIME for attribution-based verification. Experiments on multi-class brain MRI datasets show that the proposed model achieves 98.21% accuracy on the primary dataset and 95.74% accuracy on an unseen dataset, indicating strong cross-dataset generalization. Overall, the proposed approach balances simplicity, transparency, and accuracy, supporting more trustworthy and clinically applicable brain tumor classification for improved health outcomes and non-invasive disease detection.
