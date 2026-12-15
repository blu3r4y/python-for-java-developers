<!-- .slide: id="-installation" -->

# 🐍 Installation

<!-- .element: class="headline" -->

Go to [python.org](https://www.python.org/) and install the latest version of Python (3.12 or newer).

💡 **We recommend [uv](https://docs.astral.sh/uv/)**, a fast tool that installs Python and manages your packages and projects.

### Usage

- `python` can be used from the command line directly
- `pip` is the standard package manager for Python, pulling packages from [pypi.org](https://pypi.org/)
- `uv` does both in one go, e.g. `uv init`, then `uv add numpy` and `uv run main.py`

The most popular IDEs are [IntelliJ PyCharm](https://www.jetbrains.com/pycharm/) or [Visual Studio Code](https://code.visualstudio.com/).

<div class="fragment">

### What is conda?

Some courses, especially in data science and machine learning, use [conda](https://docs.conda.io/) environments instead.  
We recommend the free [Miniforge](https://conda-forge.org/download/) installer, since Anaconda needs a paid license for larger organizations.  
`numpy` / `scipy` / `torch` / ... also install fine with `pip` or `uv` nowadays.

</div>

---

## Jupyter Notebooks

Notebooks let you mix code and documentation, usually for prototyping or documentation purposes.

<div class="fragment">

### Installation

**Jupyter Notebooks** are the "classic" notebooks and **Jupyter Labs** is the new IDE-like successor of them.

```sh
pip install jupyter jupyterlab

# or, if that doesn't work
python -m pip install jupyter jupyterlab
```

</div>
<div class="fragment">

### Usage

You may want to open `*.ipynb` notebook files directly within [VS Code](https://code.visualstudio.com/docs/datascience/jupyter-notebooks) or [PyCharm](https://www.jetbrains.com/help/pycharm/jupyter-notebook-support.html).
Alternatively, you can start a stand-alone instance in the browser from the command line.

```sh
python -m juypter notebook [--notebook-dir <path>]
python -m jupyter lab [--notebook-dir <path>]
```

</div>
<div class="fragment">

### Try it now

📜 `./python/m02_jupyter_introduction.ipynb`

<!-- .element: class="snippet" -->

</div>
